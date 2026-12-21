import { PF, type Company } from '@/content/site';
import { projectCount } from '@/lib/projects';
import { Arrow, ArrowDown, Collage, Mock, OpenButton, Photo, Views, pad2 } from './bits';

export function Header() {
  return (
    <>
      <header id="hd">
        <a className="logo" href="#top">Matthew Sharp<sup>®</sup></a>
        <nav className="pill" id="pill" aria-label="Sections"><span className="nind" />
          <div className="dd">
            <a href="#work" data-s="work" aria-haspopup="true">Work <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" /></svg></a>
            <div className="menu" id="menu" aria-label="Jump to a company">
              {PF.work.map((w, i) => <button type="button" data-i={i} key={w.id}>{w.name}<span>{w.when}</span></button>)}
            </div>
          </div>
          <a href="#personal" data-s="personal">Personal projects</a>
          <a href="#school" data-s="school">School</a>
          <a href="#contact" data-s="contact">Contact</a>
        </nav>
        <a className="cta mag" href={PF.resume} target="_blank" rel="noopener">Resume <Arrow /></a>
      </header>
      <nav className="mnav" id="mnav" aria-label="Sections"><span className="nind" />
        <a href="#work" data-s="work">Work</a><a href="#personal" data-s="personal">Projects</a><a href="#school" data-s="school">School</a><a href="#contact" data-s="contact">Contact</a>
      </nav>
    </>
  );
}

export function Hero() {
  return (
    <div className="hero wrap">
      <div className="hero-top">
        <h1>Matthew Sharp is a software engineer in Tampa, FL. <span>He builds products and solves complex problems with AI, from the first client call to launch.</span></h1>
        <span className="yr">Portfolio © 2026</span>
      </div>
      <div className="stack" id="stack">
        <Mock type="race" />
        <Mock type="dashboard" />
        <Photo src="/photos/headshot.jpg" alt="Matthew at the Grand Canyon" pos="51% 40%" zoom={1.55} eager />
      </div>
      <p className="word" aria-label="Matthew Sharp"><span className="mask"><span id="wm">Matthew Sharp</span><sup>®</sup></span></p>
    </div>
  );
}

export function Statement() {
  return (
    <div className="state wrap">
      <h2 className="split">I Build Products <span className="cap"><Mock type="workflow" /></span><br />And Solve <em className="s">Complex Problems.</em></h2>
    </div>
  );
}

// Screenshots that fly in and tile the screen as you scroll.
const WALL = [
  ['kart/02-race-corner', 'merry/03-reading-animation', 'feedback/02-ai-drafted-reply', 'crash/03-3d-world'],
  ['shapemint/03-ai-design-preview', 'trip/02-plan-day-map', 'broadcast/03-insights-by-hook', 'drift/06-dashboard'],
  ['gamenight/03-tv-reverse-results', 'analytics/02-onboarding-funnel', 'video/05-trip-promo-luminous', 'zschool/01-hero'],
  ['trip/05-group-arrival-globe', 'crash/05-quiz-boss-battle', 'kart/04-split-screen-4p', 'workflow/02-definition-of-done'],
  ['drift/03-store-builder', 'merry/05-report', 'shapemint/04-3d-viewer-print-quotes', 'gamenight/02-tv-lobby-qr'],
  ['feedback/01-unified-queue', 'canvas/03-progress-tracking', 'trip/06-tiktok-to-places', 'broadcast/01-workflow-schedule']
];
export function Wall() {
  return (
    <div className="grow" id="grow">
      <div className="sticky">
        <div className="wall" id="wall" aria-hidden="true">
          {WALL.map((c, i) => (
            <div className="wc" key={i}>
              {/* each column runs twice so it always covers the screen while it drifts */}
              {c.concat(c).map((f, j) => <div className="wt" key={j}><img src={`/shots/${f}.jpg`} alt="" loading="lazy" decoding="async" /></div>)}
            </div>
          ))}
        </div>
        <div className="wshade" />
        <div className="wcount"><b>{projectCount}</b><span>projects built, at work and on my own</span></div>
        <div className="cap2"><p>Six roles since 2023. Each one taught me what works, and all of it goes into how I build.</p><a className="cta light" href="#work">See the work <Arrow /></a></div>
      </div>
    </div>
  );
}

export function Intro() {
  return (
    <div className="intro wrap">
      <p className="lead" id="lead">I’ve tested apps before they shipped, seen which products and ads win, and sat on calls with clients to find out what they really needed. Then I built it. <span className="g">Everything I learn goes back into my own AI workflow, so each project ships faster, works better and is ready to scale.</span></p>
      <a className="ul" href="#personal">See how I build ↗</a>
      <div className="value"><h6>How I add value</h6><ol id="value">{PF.value.map(v => <li key={v.t}><b>{v.t}</b><p>{v.d}</p></li>)}</ol></div>
      <Photo className="portrait" src="/photos/candid.jpg" alt="Matthew outside the US Capitol" pos="50% 30%" />
    </div>
  );
}

function Panel({ w, i }: { w: Company; i: number }) {
  const n = w.projects.length;
  return (
    <div className="wpanel" role="tabpanel" id={`p-${w.id}`} aria-labelledby={`t-${w.id}`} hidden={i !== 0}>
      <div className="co">
        <h3>{w.name}</h3>
        <div className="d">
          <div className="meta">{w.role} · {w.when}</div>
          <p>{w.blurb}</p>
          {w.lesson && <p className="lesson"><span>What it added to how I build</span>{w.lesson}</p>}
          <div className="chips">{w.duties.map(d => <span key={d}>{d}</span>)}</div>
          {w.stack && <div className="stackrow">Built with {w.stack.map(t => <span key={t}>{t}</span>)}</div>}
        </div>
      </div>
      {w.arc && <>
        <p className="lab2">How the role grew</p>
        <div className="arc" style={{ '--n': w.arc.length } as React.CSSProperties}><span className="line" /><ol>{w.arc.map(a => <li key={a.t}><b>{a.t}</b><span>{a.d}</span></li>)}</ol></div>
      </>}
      {n ? (
        <div className="grid">
          {w.projects.map((p, j) => (
            <article className="card" data-card={`${w.id}:${j}`} key={p.t}>
              <div className="top"><span>{p.tags.join(', ')}</span><span>{pad2(j + 1)} / {pad2(n)}</span></div>
              <div className="img"><Collage p={p} /><Views p={p} /><OpenButton k={`${w.id}:${j}`} /></div>
              <div className="bot">
                <div className="hd"><h4>{p.t}</h4>{p.kind && <span>{p.kind}</span>}</div>
                <p>{p.d}</p>
                {p.part && <p className="part"><b>My part:</b> {p.part}</p>}
              </div>
            </article>
          ))}
        </div>
      ) : w.note ? <div className="small-note">{w.note}</div> : null}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap">
      <div className="sh"><h2>Selected <em className="s">Work</em></h2><p>Most recent first. Every role added something to how I build. Open any project for screenshots and how it works.</p></div>
      <div className="tabbar">
        <div className="tabs" role="tablist" aria-label="Employers" id="tabs"><span className="ind" id="ind" />
          {PF.work.map((w, i) => <button role="tab" id={`t-${w.id}`} aria-controls={`p-${w.id}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} data-i={i} key={w.id}>{w.name}</button>)}
        </div>
      </div>
      <div id="panel">{PF.work.map((w, i) => <Panel w={w} i={i} key={w.id} />)}</div>
    </section>
  );
}

export function Journey() {
  const { span: S, bars } = PF, span = S.to - S.from;
  return (
    <section className="wrap" id="journey" aria-labelledby="tl">
      <div className="sh"><h2 id="tl">How I <em className="s">Got Here</em></h2><p>Every role, school and side project, on one line.</p></div>
      <div className="gantt" id="gantt" style={{ '--n': span } as React.CSSProperties}>
        <div className="g-cols">{Array.from({ length: span }, (_, i) => <i key={i}>{S.from + i}</i>)}</div>
        <div className="g-bars">
          {bars.map(b => {
            const l = (b.a - S.from) / span * 100, w = (b.b - b.a) / span * 100, out = w < 16;
            return (
              <div className={`g-bar ${b.k || ''}`} key={b.t}>
                <b style={{ left: `${l}%`, width: `${w}%` }}>{out ? '' : b.t}</b>
                {out && <em style={l + w > 70 ? { right: `${100 - l}%`, padding: '0 10px 0 0' } : { left: `${l + w}%` }}>{b.t}</em>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Personal() {
  const n = PF.personal.length;
  return (
    <section id="personal" className="wrap">
      <div className="sh"><h2>Personal <em className="s">Projects</em></h2><p><span className="tag">Built on my own time</span><br />Apps and games I build on my own, and the workflow I build all of them with. Each one is also a test of that workflow.</p></div>
      <div className="pstack" id="pstack">
        {PF.personal.map((p, i) => (
          <article className="pc" style={{ '--i': i } as React.CSSProperties} data-card={`me:${i}`} key={p.t}>
            <div className="img"><Collage p={p} /><Views p={p} /></div>
            <div className="tx">
              <div className="n">{pad2(i + 1)} / {pad2(n)}</div>
              {p.lead && <span className="badge">How I build everything</span>}
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              {p.pts && p.pts.length > 0 && <ul className="pts">{p.pts.map(x => <li key={x}>{x}</li>)}</ul>}
              <OpenButton k={`me:${i}`} />
              <div className="chips">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function School() {
  const s = PF.school;
  return (
    <section id="school" className="wrap">
      <div className="sh"><h2>Where It <em className="s">Started</em></h2><p>USF, an internship at Spectrum, teaching with CodePath and running tech for HackaBull: the part of the story before the job titles.</p></div>
      <div className="school">
        <div className="cols" id="cols">
          <div className="c">
            <Photo src="/photos/graduation.jpg" alt="Matthew in cap and gown at USF" pos="50% 32%" />
            <Photo src="/photos/usf-sign.jpg" alt="Matthew at the University of South Florida sign" pos="50% 55%" />
            <Photo className="wide" src="/photos/github-workshop.jpg" alt="Matthew teaching a GitHub workshop to a room of students" pos="62% 55%" />
          </div>
          <div className="c">
            <Photo className="wide" src="/photos/diploma.jpg" alt="USF diploma: Bachelor of Science in Computer Science" contain />
            <Photo src="/photos/hackabull.jpg" alt="Matthew at HackaBull wearing an organizer badge" pos="40% 40%" />
            <Photo src="/photos/spectrum-interns.jpg" alt="Matthew with his Spectrum intern group" pos="60% 50%" />
          </div>
        </div>
        <div className="sch" id="sch">
          <h3>{s.degree}</h3>
          <div className="meta">{s.uni} · {s.years}</div>
          <p>{s.studied}</p>
          {([['Internship', s.internships], ['Leadership', s.leadership]] as const).map(([l, xs]) => (
            <div key={l}>
              <div className="lbl">{l}</div>
              <ul className="rows">{xs.map(x => <li key={x.t}><b>{x.t}</b><span>{x.d}</span><p>{x.more}</p></li>)}</ul>
            </div>
          ))}
          {s.certs.length > 0 && <>
            <div className="lbl">Certification</div>
            {s.certs.map(c => <div className="cert" key={c.t}><Photo src={c.img} alt={`${c.t} certificate`} contain /><div><b>{c.t}</b><span>{c.d}</span></div></div>)}
          </>}
          {s.clubs.length > 0 && <><div className="lbl">Clubs</div><div className="chips">{s.clubs.map(c => <span key={c}>{c}</span>)}</div></>}
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const one = (k: number) => (
    <span key={k} style={{ display: 'contents' }}>
      <span>Open to work</span><em className="s">—</em><span>Product</span><em className="s">·</em><span>AI engineering</span><em className="s">·</em><span>Testing</span><em className="s">—</em>
    </span>
  );
  return <div className="mq" aria-hidden="true"><div id="mq">{[0, 1, 2, 3].map(one)}</div></div>;
}

export function Footer() {
  const gh = PF.links.find(l => l.t === 'GitHub')!.h, li = PF.links.find(l => l.t === 'LinkedIn')!.h;
  return (
    <footer id="contact">
      <h2>Hiring For Product <br />Or <em className="s">AI Engineering?</em></h2>
      <div className="btns">
        <a className="cta light mag" href={`mailto:${PF.email}`}>Email me <Arrow /></a>
        <a className="cta light" href={PF.resume} download="Matthew-Sharp-Resume.pdf">Download resume <ArrowDown /></a>
      </div>
      <div className="fr">
        <div><h6>Contact</h6><a href={`mailto:${PF.email}`}>{PF.email}</a><span className="plain">Tampa, FL</span></div>
        <div><h6>Sitemap</h6><a href="#work">Work</a><a href="#personal">Personal projects</a><a href="#school">School</a></div>
        <div><h6>Elsewhere</h6><a href={gh} target="_blank" rel="noopener">GitHub</a><a href={li} target="_blank" rel="noopener">LinkedIn</a></div>
      </div>
      <p className="big" aria-hidden="true">Matthew Sharp</p>
    </footer>
  );
}

export function ProjectDialog() {
  return (
    <dialog className="pv" id="pv" aria-labelledby="pvt" data-lenis-prevent="">
      <div className="pvin">
        <div className="pvhd"><div><span className="k" id="pvk" /><h3 id="pvt" /></div><button className="x" id="pvx" aria-label="Close">&times;</button></div>
        <div className="car" aria-roledescription="carousel">
          <div className="track" id="pvtrack" />
          <button className="nav prev" id="pvprev" aria-label="Previous image"><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" /></svg></button>
          <button className="nav next" id="pvnext" aria-label="Next image"><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5" /></svg></button>
        </div>
        <div className="pvcap"><span id="pvcap" /><span id="pvn" /></div>
        <div className="thumbs" id="pvthumbs" />
        <div className="pvbody">
          <div><h6>How it started</h6><p id="pvstory" /><h6>What I built</h6><ul id="pvbuilt" /><div id="pvpart" /></div>
          <div className="side"><h6>Built with</h6><div className="chips" id="pvtags" /><div id="pvlinks" /></div>
        </div>
      </div>
    </dialog>
  );
}
