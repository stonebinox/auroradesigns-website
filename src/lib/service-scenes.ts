import type { ServiceGraphic, ServiceGraphicNode } from '../data/site';

const CHAR = 0.6;
const NAME_FS = 13;
const DETAIL_FS = 10.5;

export interface SceneBox {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string[];
  detail: string[];
  kind: 'plain' | 'accent' | 'dashed';
  nameYs: number[];
  detailYs: number[];
}

export interface SceneFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface SceneArrow {
  d: string;
}

export interface SceneNote {
  x: number;
  y: number;
  text: string;
  anchor?: 'end' | 'middle';
}

export interface Scene {
  w: number;
  h: number;
  boxes: SceneBox[];
  frames: SceneFrame[];
  lines: string[];
  dashed: string[];
  dots: { x: number; y: number }[];
  arrows: SceneArrow[];
  notes: SceneNote[];
}

export interface SceneSet {
  desktop: Scene;
  mobile: Scene;
}

function wrap(text: string, width: number, fs: number): string[] {
  const max = Math.max(8, Math.floor(width / (fs * CHAR)) - 1);
  const lines: string[] = [];
  let cur = '';
  for (const word of text.split(' ')) {
    const next = cur ? `${cur} ${word}` : word;
    if (next.length > max && cur) {
      lines.push(cur);
      cur = word;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  const n = lines.length;
  if (n > 1 && !lines[n - 1].includes(' ') && lines[n - 1].length <= 4) {
    const prev = lines[n - 2].split(' ');
    if (prev.length > 1) {
      const moved = prev.pop() as string;
      lines[n - 2] = prev.join(' ');
      lines[n - 1] = `${moved} ${lines[n - 1]}`;
    }
  }
  return lines;
}

function box(
  x: number,
  y: number,
  w: number,
  h: number,
  item: ServiceGraphicNode,
  kind: SceneBox['kind'] = 'plain',
): SceneBox {
  const name = wrap(item.name, w - 24, NAME_FS);
  const detail = item.detail ? wrap(item.detail, w - 24, DETAIL_FS) : [];
  let nameYs: number[];
  let detailYs: number[];
  if (detail.length === 0) {
    const start = y + h / 2 - ((name.length - 1) * 16) / 2 + 4.5;
    nameYs = name.map((_, i) => start + i * 16);
    detailYs = [];
  } else {
    nameYs = name.map((_, i) => y + 22 + i * 16);
    detailYs = detail.map((_, i) => y + 22 + (name.length - 1) * 16 + 17 + i * 14);
  }
  return { x, y, w, h, name, detail, kind, nameYs, detailYs };
}

function empty(w: number, h: number): Scene {
  return { w, h, boxes: [], frames: [], lines: [], dashed: [], dots: [], arrows: [], notes: [] };
}

function arrow(x: number, y: number, dir: 'l' | 'r' | 'u' | 'd'): SceneArrow {
  const [ux, uy] = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[dir];
  const px = -uy;
  const py = ux;
  const a = `${x - ux * 5 + px * 3.5} ${y - uy * 5 + py * 3.5}`;
  const b = `${x - ux * 5 - px * 3.5} ${y - uy * 5 - py * 3.5}`;
  return { d: `M${a} L${x} ${y} L${b}` };
}

type Kind<K extends ServiceGraphic['kind']> = Extract<ServiceGraphic, { kind: K }>;

function embedded(g: Kind<'embedded'>): SceneSet {
  const d = empty(960, 184);
  d.frames.push({ x: 0, y: 0, w: 634, h: 184, label: g.frame });
  g.team.forEach((t, i) => d.boxes.push(box(16 + i * 206, 34, 190, 44, t)));
  d.boxes.push(box(192, 112, 250, 56, g.engineer, 'accent'));
  d.boxes.push(box(730, 64, 230, 56, g.repo));
  d.lines.push('M113 78 V96 H523 V78', 'M317 78 V112', 'M442 140 H682 V92 H730');
  d.dots.push({ x: 730, y: 92 });

  const m = empty(340, 318);
  m.frames.push({ x: 0, y: 0, w: 340, h: 226, label: g.frame });
  g.team.forEach((t, i) => {
    m.boxes.push(box(12, 34 + i * 44, 296, 36, t));
    m.lines.push(`M308 ${52 + i * 44} H324`);
  });
  m.boxes.push(box(12, 170, 296, 44, g.engineer, 'accent'));
  m.lines.push('M324 52 V192', 'M308 192 H324', 'M160 214 V262');
  m.boxes.push(box(0, 262, 340, 56, g.repo));
  m.dots.push({ x: 160, y: 262 });
  return { desktop: d, mobile: m };
}

function gateway(g: Kind<'gateway'>): SceneSet {
  const d = empty(1100, 270);
  d.boxes.push(box(0, 63, 150, 56, g.team));
  d.boxes.push(box(190, 63, 150, 56, g.assistant));
  d.boxes.push(box(380, 63, 170, 56, g.server, 'accent'));
  d.boxes.push(box(590, 55, 150, 72, g.gate, 'dashed'));
  d.frames.push({ x: 780, y: 0, w: 320, h: 182, label: g.systemsFrame });
  g.systems.forEach((s, i) => d.boxes.push(box(796, 34 + i * 48, 288, 40, s)));
  d.boxes.push(box(355, 214, 220, 56, g.audit));
  d.lines.push('M150 91 H190', 'M340 91 H380', 'M550 91 H590', 'M740 91 H780', 'M465 119 V214');
  d.dots.push({ x: 465, y: 214 });

  const m = empty(340, 554);
  const w = 296;
  m.boxes.push(box(0, 0, w, 52, g.team));
  m.boxes.push(box(0, 76, w, 52, g.assistant));
  m.boxes.push(box(0, 152, w, 52, g.server, 'accent'));
  m.boxes.push(box(0, 228, w, 52, g.gate, 'dashed'));
  m.frames.push({ x: 0, y: 304, w, h: 170, label: g.systemsFrame });
  g.systems.forEach((s, i) => m.boxes.push(box(12, 338 + i * 44, w - 24, 36, s)));
  m.boxes.push(box(0, 502, w, 52, g.audit));
  m.lines.push('M148 52 V76', 'M148 128 V152', 'M148 204 V228', 'M148 280 V304', 'M296 178 H318 V528 H296');
  m.dots.push({ x: 296, y: 528 });
  return { desktop: d, mobile: m };
}

function standards(g: Kind<'standards'>): SceneSet {
  const d = empty(900, 196);
  d.frames.push({ x: 0, y: 0, w: 900, h: 196, label: g.frame });
  g.existing.forEach((e, i) => d.boxes.push(box(16 + i * 296, 34, 276, 44, e)));
  d.boxes.push(box(300, 124, 300, 56, g.system, 'accent'));
  d.lines.push('M154 78 V108 H746 V78', 'M450 78 V124');

  const m = empty(340, 254);
  m.frames.push({ x: 0, y: 0, w: 340, h: 254, label: g.frame });
  g.existing.forEach((e, i) => {
    m.boxes.push(box(12, 34 + i * 44, 296, 36, e));
    m.lines.push(`M308 ${52 + i * 44} H324`);
  });
  m.boxes.push(box(12, 186, 296, 56, g.system, 'accent'));
  m.lines.push('M324 52 V214', 'M308 214 H324');
  return { desktop: d, mobile: m };
}

function beforeAfter(g: Kind<'beforeAfter'>): SceneSet {
  const d = empty(1000, 240);
  const rows = [
    { y: 0, label: g.beforeLabel, middle: g.before.middle, system: g.before.system, mid: 'dashed' as const },
    { y: 134, label: g.afterLabel, middle: g.after.middle, system: g.after.system, mid: 'accent' as const },
  ];
  rows.forEach((r) => {
    d.frames.push({ x: 0, y: r.y, w: 1000, h: 106, label: r.label });
    d.boxes.push(box(16, r.y + 34, 250, 56, g.customer));
    d.boxes.push(box(375, r.y + 34, 250, 56, r.middle, r.mid));
    d.boxes.push(box(734, r.y + 34, 250, 56, r.system));
    d.lines.push(`M266 ${r.y + 62} H375`, `M625 ${r.y + 62} H734`);
  });

  const m = empty(340, 512);
  rows.forEach((r, ri) => {
    const y0 = ri * 270;
    m.frames.push({ x: 0, y: y0, w: 340, h: 242, label: r.label });
    m.boxes.push(box(12, y0 + 34, 316, 52, g.customer));
    m.boxes.push(box(12, y0 + 106, 316, 52, r.middle, r.mid));
    m.boxes.push(box(12, y0 + 178, 316, 52, r.system));
    m.lines.push(`M170 ${y0 + 86} V${y0 + 106}`, `M170 ${y0 + 158} V${y0 + 178}`);
  });
  return { desktop: d, mobile: m };
}

function hub(g: Kind<'hub'>): SceneSet {
  const d = empty(900, 100);
  d.boxes.push(box(0, 18, 200, 64, g.engineers));
  d.boxes.push(box(320, 18, 260, 64, g.repo, 'accent'));
  d.boxes.push(box(700, 18, 200, 64, g.aiTools));
  d.lines.push('M200 40 H320', 'M200 60 H320', 'M580 40 H700', 'M580 60 H700');
  d.arrows.push(arrow(200, 40, 'l'), arrow(320, 60, 'r'), arrow(700, 40, 'r'), arrow(580, 60, 'l'));
  d.notes.push(
    { x: 260, y: 32, text: g.readLabel, anchor: 'middle' },
    { x: 260, y: 78, text: g.writeLabel, anchor: 'middle' },
    { x: 640, y: 32, text: g.readLabel, anchor: 'middle' },
    { x: 640, y: 78, text: g.writeLabel, anchor: 'middle' },
  );

  const m = empty(340, 288);
  m.boxes.push(box(0, 0, 340, 44, g.engineers));
  m.boxes.push(box(0, 116, 340, 56, g.repo, 'accent'));
  m.boxes.push(box(0, 244, 340, 44, g.aiTools));
  m.lines.push('M120 44 V116', 'M220 44 V116', 'M120 172 V244', 'M220 172 V244');
  m.arrows.push(arrow(120, 44, 'u'), arrow(220, 116, 'd'), arrow(120, 244, 'd'), arrow(220, 172, 'u'));
  m.notes.push(
    { x: 108, y: 84, text: g.readLabel, anchor: 'end' },
    { x: 232, y: 84, text: g.writeLabel },
    { x: 108, y: 212, text: g.readLabel, anchor: 'end' },
    { x: 232, y: 212, text: g.writeLabel },
  );
  return { desktop: d, mobile: m };
}

export function buildScenes(g: ServiceGraphic): SceneSet {
  switch (g.kind) {
    case 'embedded':
      return embedded(g);
    case 'gateway':
      return gateway(g);
    case 'standards':
      return standards(g);
    case 'beforeAfter':
      return beforeAfter(g);
    case 'hub':
      return hub(g);
  }
}
