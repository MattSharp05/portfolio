import { PF, details, shots, type Project } from '@/content/site';

// One entry per image in a project's carousel: real screenshots first, then photos, then the diagram.
// A drawn mock only stands in when a project has nothing real to show.
export type Media =
  | { k: 'img'; src: string; cap: string; cover?: boolean; pos?: string }
  | { k: 'dg'; id: string; cap: string }
  | { k: 'mock'; mock: string; cap: string };

export function mediaOf(p: Project): Media[] {
  const m: Media[] = (shots[p.sk || p.t] || []).map(x => ({ k: 'img' as const, src: x.src, cap: x.cap, cover: x.cover }));
  if (p.photo) m.unshift({ k: 'img', src: p.photo, cap: p.alt || p.t, cover: true, pos: p.pos });
  if (!m.length && p.mock) m.push({ k: 'mock', mock: p.mock, cap: p.t === 'Reading games' ? 'Visuals are kept private at the client’s request' : 'Illustration' });
  if (p.dg) m.push({ k: 'dg', id: p.dg, cap: 'How it works' });
  return m;
}

// Every project, keyed the way cards and buttons refer to it: "<company id>:<index>" or "me:<index>".
export const PROJ: Record<string, { p: Project; ctx: string }> = {};
PF.work.forEach(w => w.projects.forEach((p, i) => { PROJ[`${w.id}:${i}`] = { p, ctx: w.name + (p.kind ? ' · ' + p.kind : '') }; }));
PF.personal.forEach((p, i) => { PROJ[`me:${i}`] = { p, ctx: 'Personal project' }; });

export const projectCount = new Set([...PF.work.flatMap(w => w.projects), ...PF.personal].map(p => p.sk || p.t)).size;

export { details };
