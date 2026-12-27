import type { CaseStudyGraphic } from '../data/case-studies';
import { arrow, box, empty, type SceneSet } from './scene-kit';

type Kind<K extends CaseStudyGraphic['kind']> = Extract<CaseStudyGraphic, { kind: K }>;

function ops(g: Kind<'ops'>): SceneSet {
  const d = empty(1000, 242);
  d.boxes.push(box(0, 30, 170, 56, g.team));
  d.boxes.push(box(230, 30, 210, 56, g.assistant, 'accent'));
  d.boxes.push(box(0, 156, 170, 56, g.customers));
  d.boxes.push(box(230, 156, 210, 56, g.website));
  d.boxes.push(box(500, 93, 210, 56, g.admin));
  d.frames.push({ x: 760, y: 0, w: 240, h: 242, label: g.toolsFrame });
  g.tools.forEach((t, i) => d.boxes.push(box(776, 34 + i * 52, 208, 44, t)));
  d.lines.push('M170 58 H230', 'M440 58 H470 V121 H500', 'M170 184 H230', 'M440 184 H470 V121', 'M710 121 H760');
  d.arrows.push(arrow(230, 58, 'r'), arrow(230, 184, 'r'), arrow(500, 121, 'r'));
  d.dots.push({ x: 760, y: 121 });

  const m = empty(340, 522);
  m.boxes.push(box(0, 0, 150, 56, g.team));
  m.boxes.push(box(190, 0, 150, 56, g.customers));
  m.boxes.push(box(0, 88, 150, 68, g.assistant, 'accent'));
  m.boxes.push(box(190, 88, 150, 68, g.website));
  m.boxes.push(box(0, 200, 340, 56, g.admin));
  m.lines.push('M75 56 V88', 'M265 56 V88', 'M75 156 V178 H265 V156', 'M170 178 V200', 'M170 256 V280');
  m.arrows.push(arrow(75, 88, 'd'), arrow(265, 88, 'd'), arrow(170, 200, 'd'));
  m.frames.push({ x: 0, y: 280, w: 340, h: 242, label: g.toolsFrame });
  g.tools.forEach((t, i) => m.boxes.push(box(12, 314 + i * 52, 316, 44, t)));
  m.dots.push({ x: 170, y: 280 });
  return { desktop: d, mobile: m };
}

function standards(g: Kind<'standards'>): SceneSet {
  const d = empty(900, 272);
  d.frames.push({ x: 0, y: 0, w: 900, h: 196, label: g.frame });
  g.existing.forEach((e, i) => d.boxes.push(box(16 + i * 296, 34, 276, 44, e)));
  d.boxes.push(box(300, 124, 300, 56, g.system, 'accent'));
  d.boxes.push(box(300, 220, 300, 52, g.status, 'dashed'));
  d.lines.push('M154 78 V108 H746 V78', 'M450 78 V124');
  d.dashed.push('M450 196 V220');

  const m = empty(340, 350);
  m.frames.push({ x: 0, y: 0, w: 340, h: 274, label: g.frame });
  g.existing.forEach((e, i) => {
    m.boxes.push(box(12, 34 + i * 52, 296, 44, e));
    m.lines.push(`M308 ${56 + i * 52} H324`);
  });
  m.boxes.push(box(12, 206, 296, 56, g.system, 'accent'));
  m.boxes.push(box(0, 298, 340, 52, g.status, 'dashed'));
  m.lines.push('M324 56 V234', 'M308 234 H324');
  m.dashed.push('M170 274 V298');
  return { desktop: d, mobile: m };
}

function workflow(g: Kind<'workflow'>): SceneSet {
  const d = empty(900, 248);
  g.systems.forEach((s, i) => d.boxes.push(box(i * 232, 0, 204, 40, s)));
  d.boxes.push(box(300, 106, 300, 52, g.workflow, 'accent'));
  d.boxes.push(box(660, 106, 240, 52, g.repo));
  d.boxes.push(box(0, 196, 900, 52, g.base));
  d.lines.push('M102 40 V72 H798 V40', 'M334 40 V72', 'M566 40 V72', 'M450 72 V106', 'M450 158 V196');
  d.dashed.push('M600 132 H660');
  d.dots.push({ x: 450, y: 106 });

  const m = empty(340, 456);
  g.systems.forEach((s, i) => {
    m.boxes.push(box(0, i * 44, 296, 36, s));
    m.lines.push(`M296 ${18 + i * 44} H318`);
  });
  m.lines.push('M318 18 V236', 'M318 236 H296', 'M148 262 V304');
  m.boxes.push(box(0, 210, 296, 52, g.workflow, 'accent'));
  m.boxes.push(box(0, 304, 296, 68, g.base));
  m.boxes.push(box(0, 404, 296, 52, g.repo));
  m.dashed.push('M318 236 V430 H296');
  m.dots.push({ x: 296, y: 236 }, { x: 296, y: 430 });
  return { desktop: d, mobile: m };
}

function knowledge(g: Kind<'knowledge'>): SceneSet {
  const d = empty(900, 198);
  d.boxes.push(box(0, 0, 200, 64, g.engineers));
  d.boxes.push(box(320, 0, 260, 64, g.base, 'accent'));
  d.boxes.push(box(700, 0, 200, 64, g.hires));
  d.frames.push({ x: 193, y: 112, w: 514, h: 86, label: g.modelFrame });
  g.models.forEach((t, i) => d.boxes.push(box(209 + i * 166, 146, 150, 36, t)));
  d.lines.push('M200 32 H320', 'M580 32 H700', 'M450 64 V112');
  d.arrows.push(arrow(320, 32, 'r'), arrow(700, 32, 'r'), arrow(450, 112, 'd'));
  d.notes.push(
    { x: 260, y: 24, text: g.capturedLabel, anchor: 'middle' },
    { x: 640, y: 24, text: g.readLabel, anchor: 'middle' },
    { x: 462, y: 92, text: g.readLabel },
  );

  const m = empty(340, 378);
  m.boxes.push(box(0, 0, 296, 52, g.engineers));
  m.boxes.push(box(0, 108, 296, 56, g.base, 'accent'));
  m.boxes.push(box(0, 220, 296, 52, g.hires));
  m.frames.push({ x: 0, y: 296, w: 296, h: 82, label: g.modelFrame });
  g.models.forEach((t, i) => m.boxes.push(box(12 + i * 92, 330, 84, 36, t)));
  m.lines.push('M148 52 V108', 'M148 164 V220', 'M296 136 H318 V337 H296');
  m.arrows.push(arrow(148, 108, 'd'), arrow(148, 220, 'd'), arrow(296, 337, 'l'));
  m.notes.push(
    { x: 160, y: 84, text: g.capturedLabel },
    { x: 160, y: 196, text: g.readLabel },
    { x: 312, y: 236, text: g.readLabel, anchor: 'middle', rotate: true },
  );
  return { desktop: d, mobile: m };
}

export function buildCaseStudyScenes(g: CaseStudyGraphic): SceneSet {
  switch (g.kind) {
    case 'ops':
      return ops(g);
    case 'standards':
      return standards(g);
    case 'workflow':
      return workflow(g);
    case 'knowledge':
      return knowledge(g);
  }
}
