import { mockHTML } from '@/lib/mocks';
import { mediaOf, type Media } from '@/lib/projects';
import type { Project } from '@/content/site';

export const Arrow = () => <i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>;
export const ArrowDown = () => <i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" /></svg></i>;

export function Mock({ type }: { type: string }) {
  return <div data-mock={type} dangerouslySetInnerHTML={{ __html: mockHTML(type) }} />;
}

type PhotoProps = { src: string; alt: string; pos?: string; zoom?: number; contain?: boolean; className?: string; tone?: string; eager?: boolean };
export function Photo({ src, alt, pos = '50% 50%', zoom, contain, className, tone, eager }: PhotoProps) {
  const style: React.CSSProperties = { objectPosition: pos };
  if (zoom) { style.transform = `scale(${zoom})`; style.transformOrigin = pos; }
  return (
    <div data-photo="" data-tone={tone} className={['has-img', contain ? 'fit-contain' : '', className || ''].filter(Boolean).join(' ')}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={style} />
    </div>
  );
}

function Tile({ x, alt }: { x: Media; alt: string }) {
  if (x.k === 'img') return <div className="tile"><img className="shot" src={x.src} alt={x.cap || alt} loading="lazy" decoding="async" style={x.pos ? { objectPosition: x.pos } : undefined} /></div>;
  if (x.k === 'dg') return <div className="tile dg" data-dgtile={x.id} />;
  return <div className="tile"><Mock type={x.mock} /></div>;
}

export function Collage({ p }: { p: Project }) {
  const show = mediaOf(p).slice(0, 3);
  return <div className={`col n${show.length}`}>{show.map((x, i) => <Tile key={i} x={x} alt={p.t} />)}</div>;
}

export function Views({ p }: { p: Project }) {
  const n = mediaOf(p).length;
  return <span className="count">{n} {n === 1 ? 'view' : 'views'}</span>;
}

export function OpenButton({ k }: { k: string }) {
  return <button className="open" type="button" data-open={k}>View project<Arrow /></button>;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
