import type { ServiceGraphicNode } from '../data/site';

export const CHAR = 0.6;
export const LABEL_SIZE = 13;
export const DETAIL_SIZE = 10.5;

export interface SceneBox {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string[];
  detail: string[];
  kind: 'plain' | 'accent' | 'dashed' | 'emphasis';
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
  rotate?: boolean;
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

export function wrap(text: string, width: number, fs: number): string[] {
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

export function box(
  x: number,
  y: number,
  w: number,
  h: number,
  item: ServiceGraphicNode,
  kind: SceneBox['kind'] = 'plain',
): SceneBox {
  const name = wrap(item.name, w - 24, LABEL_SIZE);
  const detail = item.detail ? wrap(item.detail, w - 24, DETAIL_SIZE) : [];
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

export function empty(w: number, h: number): Scene {
  return { w, h, boxes: [], frames: [], lines: [], dashed: [], dots: [], arrows: [], notes: [] };
}

export function arrow(x: number, y: number, dir: 'l' | 'r' | 'u' | 'd'): SceneArrow {
  const [ux, uy] = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[dir];
  const px = -uy;
  const py = ux;
  const a = `${x - ux * 5 + px * 3.5} ${y - uy * 5 + py * 3.5}`;
  const b = `${x - ux * 5 - px * 3.5} ${y - uy * 5 - py * 3.5}`;
  return { d: `M${a} L${x} ${y} L${b}` };
}
