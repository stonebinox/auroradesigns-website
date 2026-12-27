import type { HeroGraphic } from '../data/hero';
import { arrow, box, empty, type Scene } from './scene-kit';

export function buildHeroScene(g: HeroGraphic): Scene {
  const s = empty(400, 468);
  s.boxes.push(box(60, 0, 280, 48, g.team));
  s.frames.push({ x: 0, y: 96, w: 400, h: 92, label: g.buildFrame });
  g.build.forEach((b, i) => s.boxes.push(box(18 + i * 124, 130, 116, 44, b)));
  s.frames.push({ x: 0, y: 236, w: 400, h: 128, label: g.toolsFrame });
  g.tools.forEach((t, i) => s.boxes.push(box(16 + (i % 2) * 192, 270 + Math.floor(i / 2) * 44, 176, 36, t)));
  s.boxes.push(box(60, 412, 280, 56, g.outcome, 'emphasis'));
  s.lines.push('M200 48 V96', 'M200 188 V236', 'M200 364 V412');
  s.arrows.push(arrow(200, 96, 'd'), arrow(200, 236, 'd'), arrow(200, 412, 'd'));
  s.notes.push(
    { x: 212, y: 76, text: g.askLabel },
    { x: 212, y: 216, text: g.actLabel },
  );
  return s;
}
