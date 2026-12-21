// Hand-drawn "how it works" diagrams, in the spirit of Excalidraw.
// Each spec is a small grid: nodes sit at (c, r); edges connect node ids.
// k = kind: user (a person or input), ai (a model or agent), ext (outside service), store (data), default = my code.
import { gsap } from 'gsap';

type Kind = 'user' | 'ai' | 'ext' | 'store';
type Node = { id: string; c: number; r: number; t: string; s?: string; k?: Kind };
type Edge = { a: string; b: string; l?: string; d?: number; bi?: number; bend?: number };
export type Spec = { title: string; cap: string; nodes: Node[]; edges: Edge[] };
type Placed = Node & { x: number; y: number; w: number; h: number; gc: number; gr: number };
type Pt = [number, number];
type Route = { p: Pt; q: Pt; k: Pt };
type Item = { g: SVGGElement; t: number };
export type DiagramSvg = SVGSVGElement & { _items?: Item[] };

export const specs: Record<string, Spec> = {
    wf: {
      title: 'Software Studio', cap: 'How a feature goes from an idea to a merged, tested pull request: one orchestrator runs up to three Claude Code builders in parallel and keeps its memory in Notion.',
      nodes: [
        { id: 'idea', c: 0, r: 0, t: 'Idea', s: 'I talk it through', k: 'user' },
        { id: 'prd', c: 1, r: 0, t: 'PRD + design', s: 'written to Notion' },
        { id: 'tix', c: 2, r: 0, t: 'Tickets', s: 'grouped in waves' },
        { id: 'orc', c: 3, r: 0, t: 'Orchestrator', s: 'Claude Code', k: 'ai' },
        { id: 'pr', c: 4, r: 0, t: 'Pull request', s: 'CI, e2e, code review' },
        { id: 'done', c: 5, r: 0, t: 'Merged', s: 'QA links checked on production', k: 'store' },
        { id: 'run', c: 2, r: 1, t: 'Run page', s: 'Notion: the orchestrator’s memory', k: 'store' },
        { id: 'b', c: 3, r: 1, t: 'Builders ×3', s: 'parallel sessions', k: 'ai' },
        { id: 'les', c: 5, r: 1, t: 'LESSONS.md', s: 'every rule from a real incident' }
      ],
      edges: [
        { a: 'idea', b: 'prd', l: 'interview' }, { a: 'prd', b: 'tix', l: 'plan' }, { a: 'tix', b: 'orc', l: 'run batch' },
        { a: 'orc', b: 'b', l: 'spawns' }, { a: 'b', b: 'pr', l: 'submit' }, { a: 'pr', b: 'done', l: 'merge' },
        { a: 'orc', b: 'run', l: 'state', d: 1 }, { a: 'done', b: 'les', l: 'incidents', d: 1 }
      ]
    },
    shape: {
      title: 'ShapeMint', cap: 'From a sentence or a photo to a printed object: two AI models make the shape, Blender makes it printable, and five vendors quote the print.',
      nodes: [
        { id: 'in', c: 0, r: 0, t: 'Prompt or photo', s: 'what you want made', k: 'user' },
        { id: 'img', c: 1, r: 0, t: 'Image edit', s: 'fal.ai · 4 options', k: 'ai' },
        { id: 'mesh', c: 2, r: 0, t: '3D mesh', s: 'Meshy', k: 'ai' },
        { id: 'fix', c: 3, r: 0, t: 'Repair + hollow', s: 'Blender on Modal' },
        { id: 'q', c: 4, r: 0, t: 'Quotes', s: '5 print vendors', k: 'ext' },
        { id: 'pay', c: 5, r: 0, t: 'Checkout', s: 'Stripe, split cart', k: 'ext' },
        { id: 'view', c: 2, r: 1, t: '3D viewer', s: 'in the browser' },
        { id: 'dl', c: 3, r: 1, t: 'Download', s: 'STL · OBJ · GLB', k: 'store' },
        { id: 'ship', c: 5, r: 1, t: 'Printed + shipped', s: 'status by webhook', k: 'user' }
      ],
      edges: [
        { a: 'in', b: 'img', l: 'prompt' }, { a: 'img', b: 'mesh', l: 'pick one' }, { a: 'mesh', b: 'fix', l: 'webhook' },
        { a: 'fix', b: 'q', l: 'clean mesh' }, { a: 'q', b: 'pay' }, { a: 'pay', b: 'ship', l: 'order' },
        { a: 'mesh', b: 'view', l: 'preview', d: 1 }, { a: 'fix', b: 'dl', l: 'files', d: 1 }
      ]
    },
    video: {
      title: 'Video Studio + Broadcast', cap: 'Claude Code writes and voices each video, Whisper checks every take against the script, and Broadcast posts it and feeds the numbers back into the next idea.',
      nodes: [
        { id: 'br', c: 0, r: 0, t: 'Brief', s: 'topic + style', k: 'user' },
        { id: 'sc', c: 1, r: 0, t: 'Script', s: 'Claude Code', k: 'ai' },
        { id: 'vo', c: 2, r: 0, t: 'Voice', s: 'Qwen3 TTS, local', k: 'ai' },
        { id: 'wh', c: 3, r: 0, t: 'Whisper check', s: 'word for word', k: 'ai' },
        { id: 'an', c: 4, r: 0, t: 'Animate', s: 'Remotion + Three.js' },
        { id: 'rd', c: 5, r: 0, t: 'Render', s: 'FFmpeg' },
        { id: 'ins', c: 1, r: 1, t: 'Insights', s: 'same-age comparison', k: 'ai' },
        { id: 'st', c: 3, r: 1, t: 'Stats', s: 'views, by hook + style', k: 'store' },
        { id: 'po', c: 4, r: 1, t: 'Post', s: 'pg_cron → Instagram', k: 'ext' },
        { id: 'qu', c: 5, r: 1, t: 'Queue', s: 'Broadcast', k: 'store' }
      ],
      edges: [
        { a: 'br', b: 'sc' }, { a: 'sc', b: 'vo' }, { a: 'vo', b: 'wh', l: 'takes' }, { a: 'wh', b: 'vo', l: 'mismatch: redo', d: 1 },
        { a: 'wh', b: 'an', l: 'timings' }, { a: 'an', b: 'rd' }, { a: 'rd', b: 'qu', l: 'finished video' },
        { a: 'qu', b: 'po', l: 'daily slot' }, { a: 'po', b: 'st', l: 'views' }, { a: 'st', b: 'ins' }, { a: 'ins', b: 'sc', l: 'what worked', d: 1 }
      ]
    },
    mcp: {
      title: 'Analytics MCP', cap: 'A developer asks Claude Code to “connect analytics”; the MCP server registers the app and its events, and the agent adds the tracking. Events land in partitioned Postgres and roll up into funnels.',
      nodes: [
        { id: 'dev', c: 0, r: 0, t: 'Developer', s: '“connect analytics”', k: 'user' },
        { id: 'cc', c: 1, r: 0, t: 'Claude Code', s: 'plugin + skill', k: 'ai' },
        { id: 'mcp', c: 2, r: 0, t: 'MCP server', s: '9 tools' },
        { id: 'plan', c: 3, r: 0, t: 'Tracking plan', s: 'one plan, every app', k: 'store' },
        { id: 'app', c: 1, r: 1, t: 'Their app', s: 'web SDK added' },
        { id: 'api', c: 2, r: 1, t: 'Events API', s: 'write key per app' },
        { id: 'pg', c: 3, r: 1, t: 'Postgres', s: 'monthly partitions', k: 'store' },
        { id: 'dash', c: 4, r: 1, t: 'Dashboard', s: 'onboarding funnels' }
      ],
      edges: [
        { a: 'dev', b: 'cc', l: 'asks' }, { a: 'cc', b: 'mcp', l: 'registers' }, { a: 'mcp', b: 'plan', l: 'reads', d: 1 },
        { a: 'cc', b: 'app', l: 'adds tracking' }, { a: 'app', b: 'api', l: 'events' }, { a: 'api', b: 'pg' }, { a: 'pg', b: 'dash', l: 'rollups' }
      ]
    },
    fb: {
      title: 'Customer feedback hub', cap: 'Three feedback sources become one record, Claude tags and drafts, and each reply goes back out through the channel it came from.',
      nodes: [
        { id: 'as', c: 0, r: 0, t: 'App Store reviews', s: 'Apple RSS feed', k: 'ext' },
        { id: 'em', c: 0, r: 1, t: 'Support email', s: 'IMAP', k: 'ext' },
        { id: 'ia', c: 0, r: 2, t: 'In-app reports', s: 'support desk', k: 'ext' },
        { id: 'no', c: 1, r: 1, t: 'Normalize', s: 'one record shape' },
        { id: 'ai', c: 2, r: 1, t: 'Claude Haiku', s: 'tag · translate · draft', k: 'ai' },
        { id: 'qu', c: 3, r: 1, t: 'Queue', s: 'by app', k: 'store' },
        { id: 'ok', c: 4, r: 1, t: 'Approve', s: 'or auto-send, per category', k: 'user' },
        { id: 're', c: 5, r: 1, t: 'Reply', s: 'same channel it came from' }
      ],
      edges: [{ a: 'as', b: 'no' }, { a: 'em', b: 'no' }, { a: 'ia', b: 'no' }, { a: 'no', b: 'ai' }, { a: 'ai', b: 'qu', l: 'checked' }, { a: 'qu', b: 'ok' }, { a: 'ok', b: 're', l: 'send' }]
    },
    merry: {
      title: 'Ask Merry', cap: 'The browser does the counting and Claude writes the report. The raw chat is never stored, and paid sections only render on the server after payment.',
      nodes: [
        { id: 'ex', c: 0, r: 0, t: 'Chat export', s: '7 messaging apps', k: 'user' },
        { id: 'rec', c: 0, r: 1, t: 'Screen recording', s: 'for apps with no export', k: 'user' },
        { id: 'pa', c: 1, r: 0, t: 'Parser', s: 'in the browser' },
        { id: 'fr', c: 1, r: 1, t: 'Read frames', s: 'Claude', k: 'ai' },
        { id: 'st', c: 2, r: 0, t: 'Stats', s: 'who texts first, and more' },
        { id: 'rep', c: 3, r: 0, t: 'Report', s: 'Claude, JSON checked', k: 'ai' },
        { id: 'pre', c: 4, r: 0, t: 'Free preview' },
        { id: 'pay', c: 4, r: 1, t: 'Stripe', s: 'one-time unlock', k: 'ext' },
        { id: 'full', c: 5, r: 0, t: 'Full report', s: 'rendered on the server', k: 'store' }
      ],
      edges: [
        { a: 'ex', b: 'pa' }, { a: 'rec', b: 'fr' }, { a: 'fr', b: 'st', l: 'messages' }, { a: 'pa', b: 'st' }, { a: 'st', b: 'rep' },
        { a: 'rep', b: 'pre' }, { a: 'pre', b: 'pay', l: 'unlock' }, { a: 'pay', b: 'full', l: 'paid' }
      ]
    },
    drift: {
      title: 'Drift', cap: 'A merchant picks products, launches a store or syncs one, and every paid order becomes a job that pays and messages the supplier, with retries.',
      nodes: [
        { id: 'cat', c: 0, r: 0, t: 'Supplier catalog', s: 'CJ Dropshipping', k: 'ext' },
        { id: 'pick', c: 1, r: 0, t: 'Product picks', s: 'trending + search', k: 'user' },
        { id: 'st', c: 2, r: 0, t: 'Hosted store', s: '4 themes' },
        { id: 'sh', c: 2, r: 1, t: 'Shopify / Wix', s: 'synced', k: 'ext' },
        { id: 'ord', c: 3, r: 0, t: 'Paid order', s: 'Stripe', k: 'user' },
        { id: 'job', c: 4, r: 0, t: 'Job queue', s: 'leases · retries', k: 'store' },
        { id: 'sup', c: 5, r: 0, t: 'Supplier ships', s: 'two-phase payment', k: 'ext' },
        { id: 'pay', c: 4, r: 1, t: 'Merchant payout', s: 'Stripe Connect', k: 'ext' }
      ],
      edges: [
        { a: 'cat', b: 'pick' }, { a: 'pick', b: 'st', l: 'launch' }, { a: 'pick', b: 'sh', l: 'publish' }, { a: 'st', b: 'ord' }, { a: 'sh', b: 'ord' },
        { a: 'ord', b: 'job', l: 'fulfil' }, { a: 'job', b: 'sup' }, { a: 'ord', b: 'pay', d: 1 }
      ]
    },
    gn: {
      title: 'Game night', cap: 'The TV holds the game; phones only send requests. There is no game server: everything rides a realtime channel, and private answers are encrypted end to end.',
      nodes: [
        { id: 'tv', c: 0, r: 1, t: 'TV or laptop', s: 'host, owns the game state', k: 'store' },
        { id: 'ch', c: 1, r: 1, t: 'Realtime channel', s: 'Supabase broadcast, no DB', k: 'ext' },
        { id: 'p1', c: 2, r: 0, t: 'Phone', s: 'joins by QR code', k: 'user' },
        { id: 'p2', c: 2, r: 1, t: 'Phone', s: 'records, guesses, draws', k: 'user' },
        { id: 'p3', c: 2, r: 2, t: 'Up to 10 phones', s: 'no app, no accounts', k: 'user' }
      ],
      edges: [{ a: 'tv', b: 'ch', l: 'game state', bi: 1 }, { a: 'ch', b: 'p1', bi: 1 }, { a: 'ch', b: 'p2', l: 'encrypted', bi: 1 }, { a: 'ch', b: 'p3', bi: 1 }]
    },
    kart: {
      title: 'Kart racer', cap: 'A fixed 60 Hz simulation that gives the same result every time, so the host can be the source of truth and other players predict ahead of it.',
      nodes: [
        { id: 'in', c: 0, r: 0, t: 'Inputs', s: 'keys · touch · phone tilt', k: 'user' },
        { id: 'sim', c: 1, r: 0, t: 'Simulation', s: 'fixed 60 Hz, seeded' },
        { id: 'ai', c: 1, r: 1, t: 'AI drivers', s: 'racing line + items', k: 'ai' },
        { id: 'host', c: 2, r: 0, t: 'Host', s: 'source of truth', k: 'store' },
        { id: 'rtc', c: 3, r: 0, t: 'WebRTC', s: 'data channels', k: 'ext' },
        { id: 'oth', c: 4, r: 0, t: 'Other players', s: 'predict + re-simulate', k: 'user' },
        { id: 'lb', c: 2, r: 1, t: 'Leaderboards', s: 'Supabase', k: 'store' }
      ],
      edges: [{ a: 'in', b: 'sim' }, { a: 'ai', b: 'sim' }, { a: 'sim', b: 'host', l: 'snapshots' }, { a: 'host', b: 'rtc' }, { a: 'rtc', b: 'oth', l: 'state', bi: 1 }, { a: 'host', b: 'lb', l: 'lap times', d: 1 }]
    },
    trip: {
      title: 'Trip', cap: 'Anything you have, a PDF, a screenshot or a TikTok, becomes a card and a pin. A scored test set in CI tracks how well the AI reads bookings.',
      nodes: [
        { id: 'pdf', c: 0, r: 0, t: 'Booking PDF', k: 'user' },
        { id: 'img', c: 0, r: 1, t: 'Screenshot', k: 'user' },
        { id: 'tt', c: 0, r: 2, t: 'TikTok link', k: 'user' },
        { id: 'ai', c: 1, r: 1, t: 'Gemini', s: 'reads it', k: 'ai' },
        { id: 'gold', c: 1, r: 2, t: 'Golden set', s: 'scored in CI', k: 'store' },
        { id: 'rv', c: 2, r: 1, t: 'Review', s: 'you confirm the fields', k: 'user' },
        { id: 'card', c: 3, r: 1, t: 'Wallet card' },
        { id: 'map', c: 4, r: 1, t: 'Map + itinerary', s: 'linked both ways' }
      ],
      edges: [{ a: 'pdf', b: 'ai' }, { a: 'img', b: 'ai' }, { a: 'tt', b: 'ai' }, { a: 'gold', b: 'ai', l: '82.7% → 90%', d: 1 }, { a: 'ai', b: 'rv', l: 'fields' }, { a: 'rv', b: 'card' }, { a: 'card', b: 'map', l: 'pins' }]
    },
    crash: {
      title: 'Crash Course', cap: 'The professor draws the course as a 2D map; a compile step turns it into a 3D world, and the AI tutor and quizzes come from the professor’s own material.',
      nodes: [
        { id: 'pr', c: 0, r: 0, t: 'Professor', k: 'user' },
        { id: 'ed', c: 1, r: 0, t: 'Map editor', s: '2D node graph' },
        { id: 'co', c: 2, r: 0, t: 'Compile', s: 'graph → world' },
        { id: 'w', c: 3, r: 0, t: '3D world', s: 'physics, quiz bosses' },
        { id: 'stu', c: 4, r: 0, t: 'Students', s: 'walk it, level up', k: 'user' },
        { id: 'mat', c: 0, r: 1, t: 'PDFs + lectures', k: 'store' },
        { id: 'tr', c: 1, r: 1, t: 'Transcribe', s: 'ffmpeg.wasm → OpenAI', k: 'ai' },
        { id: 'tu', c: 2, r: 1, t: 'Tutor + quizzes', s: 'OpenAI', k: 'ai' }
      ],
      edges: [{ a: 'pr', b: 'ed' }, { a: 'ed', b: 'co' }, { a: 'co', b: 'w', l: 'builds' }, { a: 'stu', b: 'w', l: 'plays' }, { a: 'mat', b: 'tr' }, { a: 'tr', b: 'tu', l: 'text' }, { a: 'tu', b: 'w', l: 'checkpoints' }]
    }
  };

export const FILL: Record<string, string> = { user: '#ffe8cc', ai: '#d0e4ff', ext: '#fff3bf', store: '#d3f9d8', '': '#ffffff' };
const INK = '#1e1e1e', AC = '#2176ff';
const NS = 'http://www.w3.org/2000/svg';

function rng(seed: string) {
  let a = 0;
  for (const ch of seed) a = (a * 31 + ch.charCodeAt(0)) | 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
type Rand = () => number;

// Layout: horizontal on wide screens, transposed (top to bottom) on narrow ones.
function layout(spec: Spec, vertical: boolean) {
  const G = vertical ? { cw: 250, ch: 132, w: 168, h: 70, pad: 24, left: 58 } : { cw: 258, ch: 140, w: 170, h: 72, pad: 28, left: 0 };
  const nodes: Placed[] = spec.nodes.map(n => {
    const c = vertical ? n.r : n.c, r = vertical ? n.c : n.r;
    return { ...n, x: G.left + G.pad + c * G.cw + (G.cw - G.w) / 2, y: G.pad + r * G.ch + (G.ch - G.h) / 2, w: G.w, h: G.h, gc: c, gr: r };
  });
  const cols = Math.max(...nodes.map(n => n.gc)) + 1, rows = Math.max(...nodes.map(n => n.gr)) + 1;
  return { nodes, W: G.left + G.pad * 2 + cols * G.cw, H: G.pad * 2 + rows * G.ch };
}

// Where an edge leaves one box and enters the other, and how much it bends.
// A backwards edge goes straight if the way is clear, or arcs around when a box or the reverse edge is in the way.
function route(A: Placed, B: Placed, e: Edge, ctx: { nodes: Placed[]; edges: Edge[] }): Route {
  const ac: Pt = [A.x + A.w / 2, A.y + A.h / 2], bc: Pt = [B.x + B.w / 2, B.y + B.h / 2];
  const dx = B.gc - A.gc, dy = B.gr - A.gr;
  const between = (axis: 'row' | 'col') => ctx.nodes.some(n => axis === 'row' ? n.gr === A.gr && (n.gc - A.gc) * (n.gc - B.gc) < 0 : n.gc === A.gc && (n.gr - A.gr) * (n.gr - B.gr) < 0);
  const reverse = ctx.edges.some(f => f.a === e.b && f.b === e.a);
  let p: Pt, q: Pt, k: Pt | undefined;
  const bend = e.bend || 0;
  if (dy === 0 && dx < 0 && (reverse || between('row'))) {          // arc over the top
    p = [ac[0] - 22, A.y]; q = [bc[0] + 22, B.y]; k = [(p[0] + q[0]) / 2, A.y - 64];
  } else if (dx === 0 && dy < 0 && (reverse || between('col'))) {   // arc round the left
    p = [A.x, ac[1] - 12]; q = [B.x, bc[1] + 12]; k = [A.x - 70, (p[1] + q[1]) / 2];
  } else if (Math.abs(dx) >= Math.abs(dy) && dx !== 0) { p = [dx > 0 ? A.x + A.w : A.x, ac[1]]; q = [dx > 0 ? B.x : B.x + B.w, bc[1]]; }
  else { p = [ac[0], dy > 0 ? A.y + A.h : A.y]; q = [bc[0], dy > 0 ? B.y : B.y + B.h]; }
  const pad = 6, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L;
  if (!k) { p = [p[0] + ux * pad, p[1] + uy * pad]; q = [q[0] - ux * pad, q[1] - uy * pad]; k = [(p[0] + q[0]) / 2 + uy * bend, (p[1] + q[1]) / 2 - ux * bend]; }
  return { p, q, k };
}

const qpt = (r: Route, t: number): Pt => [(1 - t) ** 2 * r.p[0] + 2 * (1 - t) * t * r.k[0] + t * t * r.q[0], (1 - t) ** 2 * r.p[1] + 2 * (1 - t) * t * r.k[1] + t * t * r.q[1]];

function roughRect(x: number, y: number, w: number, h: number, R: Rand, j: number) {
  const o = () => (R() - .5) * j, r = 9;
  return `M${x + r + o()} ${y + o()} L${x + w - r + o()} ${y + o()} Q${x + w} ${y} ${x + w + o()} ${y + r + o()} L${x + w + o()} ${y + h - r + o()} Q${x + w} ${y + h} ${x + w - r + o()} ${y + h + o()} L${x + r + o()} ${y + h + o()} Q${x} ${y + h} ${x + o()} ${y + h - r + o()} L${x + o()} ${y + r + o()} Q${x} ${y} ${x + r + o() + 2} ${y + o()}`;
}
function roughCurve(r: Route, R: Rand, j: number) {
  const o = () => (R() - .5) * j;
  return `M${r.p[0] + o()} ${r.p[1] + o()} Q${r.k[0] + o() * 3} ${r.k[1] + o() * 3} ${r.q[0]} ${r.q[1]}`;
}
function head(r: Route, at: 'start' | 'end') {
  const tip = at === 'start' ? r.p : r.q, from = at === 'start' ? qpt(r, .1) : qpt(r, .9);
  const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]), L = 11, s = .45;
  const p1 = [tip[0] - L * Math.cos(a - s), tip[1] - L * Math.sin(a - s)], p2 = [tip[0] - L * Math.cos(a + s), tip[1] - L * Math.sin(a + s)];
  return `M${p1[0]} ${p1[1]} L${tip[0]} ${tip[1]} L${p2[0]} ${p2[1]}`;
}
function wrap(s: string | undefined, n: number) {
  if (!s) return [];
  const out: string[] = []; let line = '';
  for (const w of s.split(' ')) { if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }
  out.push(line);
  return out.slice(0, 2);
}
function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number | undefined>, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) { const v = attrs[k]; if (v !== '' && v != null) e.setAttribute(k, String(v)); }
  if (parent) parent.appendChild(e);
  return e;
}

export function render(host: Element, id: string, opts: { vertical?: boolean; max?: number } = {}): DiagramSvg | null {
  const spec = specs[id]; if (!spec) return null;
  const vertical = !!opts.vertical, R = rng(id + (vertical ? 'v' : 'h')), L = layout(spec, vertical);
  const by: Record<string, Placed> = {};
  L.nodes.forEach(n => (by[n.id] = n));
  host.innerHTML = '';
  const svg = el('svg', { viewBox: `0 0 ${L.W} ${L.H}`, role: 'img', 'aria-label': `${spec.title}: ${spec.cap}`, class: 'dg-svg' }, host) as DiagramSvg;
  svg.style.maxWidth = (opts.max || L.W) + 'px';
  const order = new Map<string, number>();
  [...L.nodes].sort((a, b) => (vertical ? a.gr - b.gr || a.gc - b.gc : a.gc - b.gc || a.gr - b.gr)).forEach((n, i) => order.set(n.id, i));
  const items: Item[] = [];
  spec.edges.forEach(e => {
    const A = by[e.a], B = by[e.b]; if (!A || !B) return;
    const r = route(A, B, e, { nodes: L.nodes, edges: spec.edges }), g = el('g', { class: 'dg-e' + (e.d ? ' dash' : '') }, svg);
    el('path', { d: roughCurve(r, R, 2.4), fill: 'none', stroke: INK, 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-dasharray': e.d ? '6 6' : '', pathLength: e.d ? '' : 1, class: e.d ? '' : 'draw' }, g);
    el('path', { d: head(r, 'end'), fill: 'none', stroke: INK, 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'tip' }, g);
    if (e.bi) el('path', { d: head(r, 'start'), fill: 'none', stroke: INK, 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'tip' }, g);
    if (e.l) {
      const m = qpt(r, .5), flat = Math.abs(r.q[1] - r.p[1]) < 4, w = e.l.length * 6.9 + 12, y = flat ? m[1] - 13 : m[1];
      el('rect', { x: m[0] - w / 2, y: y - 10, width: w, height: 20, rx: 6, fill: 'var(--dg-bg,#fff)', class: 'lbg' }, g);
      el('text', { x: m[0], y: y + 4.5, 'text-anchor': 'middle', class: 'dg-l' }, g).textContent = e.l;
    }
    items.push({ g, t: Math.max(order.get(e.a)!, order.get(e.b)!) + .6 });
  });
  L.nodes.forEach(n => {
    const g = el('g', { class: 'dg-n' }, svg);
    el('path', { d: roughRect(n.x + 3, n.y + 3, n.w, n.h, R, 0), fill: FILL[n.k || ''], stroke: 'none', class: 'fill' }, g);
    el('path', { d: roughRect(n.x, n.y, n.w, n.h, R, 2.2), fill: 'none', stroke: n.k === 'ai' ? AC : INK, 'stroke-width': 1.8, 'stroke-linecap': 'round', pathLength: 1, class: 'draw' }, g);
    el('path', { d: roughRect(n.x, n.y, n.w, n.h, R, 3.2), fill: 'none', stroke: n.k === 'ai' ? AC : INK, 'stroke-width': .9, opacity: .55, 'stroke-linecap': 'round', pathLength: 1, class: 'draw' }, g);
    const sub = wrap(n.s, 26), cy = n.y + n.h / 2 - (sub.length ? sub.length * 7 : -6) + 2;
    el('text', { x: n.x + n.w / 2, y: cy, 'text-anchor': 'middle', class: 'dg-t' }, g).textContent = n.t;
    sub.forEach((s, i) => (el('text', { x: n.x + n.w / 2, y: cy + 17 + i * 14, 'text-anchor': 'middle', class: 'dg-s' }, g).textContent = s));
    items.push({ g, t: order.get(n.id)! });
  });
  svg._items = items.sort((a, b) => a.t - b.t);
  return svg;
}

// Draw the diagram in, stroke by stroke. With reduced motion it is simply shown.
export function play(svg: DiagramSvg | null, quick?: boolean) {
  if (!svg || !svg._items || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const tl = gsap.timeline(), step = quick ? .09 : .16;
  svg._items.forEach(({ g, t }) => {
    const at = t * step;
    tl.fromTo(g.querySelectorAll('.draw'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .7, ease: 'power2.out' }, at);
    tl.fromTo(g.querySelectorAll('.fill,text,.tip,.lbg,path:not(.draw):not(.fill)'), { opacity: 0 }, { opacity: 1, duration: .45 }, at + .25);
  });
  return tl;
}
