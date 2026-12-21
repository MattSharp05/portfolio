'use client';

// Everything that moves or responds on the page: work tabs, the nav highlight,
// the project window and the scroll animations. The markup itself is rendered on the server.
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { PROJ, details, mediaOf, type Media } from '@/lib/projects';
import { mockHTML } from '@/lib/mocks';
import { render as drawDiagram, play as playDiagram, type DiagramSvg } from '@/lib/diagrams';

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export default function Behaviors() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as T[];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const narrow = matchMedia('(max-width:760px)');
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: EventTarget, type: K | string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, opts);
      off.push(() => t.removeEventListener(type, fn as EventListener, opts));
    };

    gsap.registerPlugin(ScrollTrigger, SplitText);

    // ---- hand-drawn diagram tiles in the cards
    const drawTiles = (root: ParentNode) => $$('[data-dgtile]', root).forEach(t => { if (!t.firstChild) drawDiagram(t, t.dataset.dgtile!); });
    drawTiles(document);

    // ---- smooth scrolling, for a mouse and when motion is allowed
    let lenis: Lenis | null = null;
    if (!reduce.matches && fine.matches) {
      lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.1 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      off.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
      $$<HTMLAnchorElement>('a[href^="#"]').forEach(a => on(a, 'click', (e: MouseEvent) => {
        const t = document.querySelector(a.getAttribute('href')!);
        if (t) { e.preventDefault(); lenis!.scrollTo(t as HTMLElement, { offset: -20, duration: 1.4 }); }
      }));
    }
    const goTo = (el: HTMLElement) => lenis ? lenis.scrollTo(el, { offset: -20, duration: 1.3 }) : el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });

    // ---- magnetic buttons
    if (fine.matches && !reduce.matches) $$('.mag').forEach(el => {
      on(el, 'pointermove', (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4, ease: 'power2.out' });
      });
      on(el, 'pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,0.4)' }));
    });

    // ---- work tabs
    const tabs = $$<HTMLButtonElement>('#tabs button'), ind = $('#ind'), panels = $$('.wpanel');
    let cur = 0;
    const moveInd = () => { const t = tabs[cur]; ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`; };
    function show(i: number, animate: boolean) {
      cur = i;
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); t.tabIndex = j === i ? 0 : -1; });
      moveInd();
      const put = () => {
        panels.forEach((p, j) => { p.hidden = j !== i; });
        const p = panels[i];
        if (animate && !reduce.matches) {
          gsap.from($$('.co > *, .card, .small-note', p), { y: 40, opacity: 0, duration: .9, ease: 'expo.out', stagger: .06 });
          gsap.from($$('.card .img', p), { clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'expo.out', stagger: .06 });
          gsap.fromTo($$('.arc .line', p), { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 1.6, ease: 'expo.inOut' });
        }
        ScrollTrigger.refresh();
      };
      if (animate && !reduce.matches) gsap.to('#panel', { opacity: 0, y: -10, duration: .25, onComplete: () => { gsap.set('#panel', { opacity: 1, y: 0 }); put(); } });
      else put();
    }
    tabs.forEach((t, i) => {
      on(t, 'click', () => show(i, true));
      on(t, 'keydown', (e: KeyboardEvent) => {
        const k = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
        if (k) { e.preventDefault(); const n = (cur + k + tabs.length) % tabs.length; tabs[n].focus(); show(n, true); }
      });
    });
    moveInd();
    document.fonts?.ready.then(moveInd);
    on(window, 'resize', moveInd);

    // ---- nav: work menu, active section, sliding highlight
    on($('#menu'), 'click', (e: MouseEvent) => {
      const b = (e.target as Element).closest('button') as HTMLButtonElement | null; if (!b) return;
      show(+b.dataset.i!, false); goTo($('#work')); b.blur();
    });
    const navs = [$('#pill'), $('#mnav')];
    function mark(id: string | null) {
      navs.forEach(nav => {
        const links = $$<HTMLAnchorElement>('a[data-s]', nav), hit = links.find(a => a.dataset.s === id), bar = $('.nind', nav);
        links.forEach(a => a.classList.toggle('on', a === hit));
        if (hit) { hit.setAttribute('aria-current', 'true'); bar.style.opacity = '1'; bar.style.width = hit.offsetWidth + 'px'; bar.style.transform = `translateX(${hit.getBoundingClientRect().left - nav.getBoundingClientRect().left}px)`; }
        else bar.style.opacity = '0';
        links.forEach(a => a !== hit && a.removeAttribute('aria-current'));
      });
    }
    const areas: [string, string][] = [['', '.hero'], ['', '.state'], ['', '#grow'], ['', '.intro'], ['work', '#work'], ['work', '#journey'], ['personal', '#personal'], ['school', '#school'], ['contact', '#contact']];
    let current: string | null = null;
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { current = (e.target as HTMLElement).dataset.nav!; mark(current); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    areas.forEach(([k, sel]) => { const el = $(sel); el.dataset.nav = k; spy.observe(el); });
    off.push(() => spy.disconnect());
    on(window, 'resize', () => mark(current));

    // ---- project window: carousel of screenshots and diagrams, plus the write-up
    const pv = $<HTMLDialogElement>('#pv'), track = $('#pvtrack');
    let slides: Media[] = [], si = 0;
    function go(n: number, quick?: boolean) {
      si = Math.max(0, Math.min(slides.length - 1, n));
      track.style.transition = quick ? 'none' : '';
      track.style.transform = `translateX(${-100 * si}%)`;
      $('#pvcap').textContent = slides[si].cap || '';
      $('#pvn').textContent = slides.length > 1 ? `${si + 1} / ${slides.length}` : '';
      $<HTMLButtonElement>('#pvprev').disabled = si === 0; $<HTMLButtonElement>('#pvnext').disabled = si === slides.length - 1;
      $$('#pvthumbs button').forEach((b, j) => b.setAttribute('aria-current', String(j === si)));
      $$('.slide', track).forEach((el, j) => el.setAttribute('aria-hidden', String(j !== si)));
      const c = track.children[si] as HTMLElement | undefined;
      if (c && c.dataset.dg && !c.dataset.played) { c.dataset.played = '1'; playDiagram(drawDiagram(c, c.dataset.dg, { vertical: narrow.matches }) as DiagramSvg, true); }
    }
    function openProject(key: string) {
      const entry = PROJ[key]; if (!entry) return;
      const { p, ctx } = entry, dt = details[p.t];
      slides = mediaOf(p);
      $('#pvk').textContent = ctx; $('#pvt').textContent = p.t;
      track.innerHTML = slides.map(x => x.k === 'img' ? `<div class="slide${x.cover ? ' cover' : ''}"><img src="${x.src}" alt="${esc(x.cap || p.t)}"${x.pos ? ` style="object-position:${x.pos}"` : ''}></div>`
        : x.k === 'dg' ? `<div class="slide dg" data-dg="${x.id}"></div>` : `<div class="slide"><div data-mock="${x.mock}">${mockHTML(x.mock)}</div></div>`).join('');
      $('#pvthumbs').innerHTML = slides.length > 1 ? slides.map((x, j) => `<button type="button" aria-label="Show image ${j + 1}" data-j="${j}">${x.k === 'img' ? `<img src="${x.src}" alt="">` : `<span>${x.k === 'dg' ? 'How it works' : 'Preview'}</span>`}</button>`).join('') : '';
      $('#pvstory').textContent = dt?.story || p.d;
      $('#pvbuilt').innerHTML = (dt?.built || p.pts || []).map(x => `<li>${esc(x)}</li>`).join('');
      $('#pvpart').innerHTML = p.part ? `<h6>My part</h6><p>${esc(p.part)}</p>` : '';
      $('#pvtags').innerHTML = p.tags.map(t => `<span>${esc(t)}</span>`).join('');
      $('#pvlinks').innerHTML = p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Visit the live site ↗</a>` : '';
      pv.showModal(); lenis?.stop();
      $('.pvin').scrollTop = 0;
      go(0, true);
    }
    on(document, 'click', (e: MouseEvent) => {
      const t = (e.target as Element).closest('[data-open],[data-card]') as HTMLElement | null; if (!t || pv.contains(t)) return;
      e.preventDefault(); openProject(t.dataset.open || t.dataset.card!);
    });
    on($('#pvprev'), 'click', () => go(si - 1));
    on($('#pvnext'), 'click', () => go(si + 1));
    on($('#pvthumbs'), 'click', (e: MouseEvent) => { const b = (e.target as Element).closest('button') as HTMLElement | null; if (b) go(+b.dataset.j!); });
    on($('#pvx'), 'click', () => pv.close());
    on(pv, 'click', (e: MouseEvent) => { if (e.target === pv) pv.close(); });
    on(pv, 'close', () => lenis?.start());
    on(pv, 'keydown', (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(si + 1); if (e.key === 'ArrowLeft') go(si - 1); });
    let sx: number | null = null;
    on(track, 'pointerdown', (e: PointerEvent) => { sx = e.clientX; });
    on(window, 'pointerup', (e: PointerEvent) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) go(si + (dx < 0 ? 1 : -1)); });

    // ---- scroll animations
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // intro: wordmark rises, cards fan out
      const wm = new SplitText('#wm', { type: 'chars' });
      const cards = $$('#stack > div');
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(wm.chars, { yPercent: 110, duration: 1.4, stagger: .04 })
        .from('.hero-top > *', { y: 20, opacity: 0, duration: 1, stagger: .1 }, '<.2')
        .from(cards, { y: 200, rotate: 0, opacity: 0, duration: 1.3, stagger: .08 }, '<')
        .to(cards[0], { rotate: -9, x: -40, duration: 1.2 }, '-=.9')
        .to(cards[1], { rotate: 6, x: 30, y: -10, duration: 1.2 }, '<');
      // fan wider as you scroll away
      gsap.to(cards[0], { x: -180, rotate: -16, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(cards[1], { x: 170, rotate: 14, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('#wm', { yPercent: -20, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // mouse tilt on the card stack
      const tilt = (e: PointerEvent) => {
        const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
        gsap.to('#stack', { rotateY: dx * 12, rotateX: -dy * 10, duration: .8, ease: 'power2.out' });
      };
      if (fine.matches) addEventListener('pointermove', tilt);

      // headline lines rise in
      $$('.split').forEach(el => {
        const s = new SplitText(el, { type: 'lines', mask: 'lines' });
        gsap.from(s.lines, { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
      $$('.sh h2').forEach(el => gsap.from(el, { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));

      // wall of real work: screenshots fly in and tile the screen
      const R = gsap.utils.random;
      gsap.timeline({ scrollTrigger: { trigger: '#grow', start: 'top top', end: 'bottom bottom', scrub: true } })
        .from('#wall .wt', { x: () => R(-500, 500), y: () => R(300, 900), rotation: () => R(-28, 28), scale: .55, opacity: 0, ease: 'power2.out', duration: .5, stagger: { each: .012, from: 'random' } }, 0)
        .fromTo('#wall .wc:nth-child(odd)', { yPercent: 0 }, { yPercent: -14, ease: 'none', duration: 1.1 }, 0)
        .fromTo('#wall .wc:nth-child(even)', { yPercent: -4 }, { yPercent: 8, ease: 'none', duration: 1.1 }, 0)
        .fromTo('#wall', { scale: .92 }, { scale: 1.08, ease: 'none', duration: 1.1 }, 0)
        .to('#grow .wshade', { opacity: 1, ease: 'none', duration: .25 }, .62)
        .to('#grow .wcount', { opacity: 1, ease: 'none', duration: .2 }, .7)
        .from('#grow .cap2', { opacity: 0, y: 30, ease: 'none', duration: .25 }, .75);

      // word-by-word blur reveal
      const words = new SplitText('#lead', { type: 'words' });
      gsap.fromTo(words.words, { opacity: .12, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0px)', stagger: .05, ease: 'none', scrollTrigger: { trigger: '#lead', start: 'top 80%', end: 'bottom 45%', scrub: true } });

      // value points rise in one by one
      gsap.from('#value li', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '#value', start: 'top 85%' } });
      gsap.from('.intro .portrait', { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.intro .portrait', start: 'top 85%' } });

      // school photo columns move against each other
      gsap.to('#cols .c:nth-child(1)', { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '#cols', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to('#cols .c:nth-child(2)', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '#cols', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('#sch > *', { y: 30, opacity: 0, stagger: .06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#sch', start: 'top 80%' } });

      // first tab's timeline and cards
      const first = panels[0], tall = matchMedia('(max-width:860px)').matches;
      if ($('.arc', first)) {
        gsap.from($('.arc .line', first), { scaleX: tall ? 1 : 0, scaleY: tall ? 0 : 1, ease: 'none', scrollTrigger: { trigger: $('.arc', first), start: 'top 85%', end: 'top 45%', scrub: true } });
        gsap.from($$('.arc li', first), { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: $('.arc', first), start: 'top 80%' } });
      }
      if ($('.grid', first)) gsap.from($$('.card .img', first), { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: $('.grid', first), start: 'top 80%' } });

      // timeline bars draw in
      gsap.from('.g-bar em', { opacity: 0, stagger: .12, ease: 'none', scrollTrigger: { trigger: '#gantt', start: 'top 85%', end: 'bottom 60%', scrub: true } });
      gsap.from('.g-bar b', { clipPath: 'inset(0 100% 0 0)', ease: 'none', stagger: .12, scrollTrigger: { trigger: '#gantt', start: 'top 85%', end: 'bottom 60%', scrub: true } });

      // stacking personal cards: each one shrinks as the next arrives.
      // fromTo with an explicit brightness(1): tweening from "none" flashes black.
      if (matchMedia('(min-width: 861px)').matches) {
        const pcs = $$('.pc');
        pcs.forEach((c, i) => {
          if (i === pcs.length - 1) return;
          gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, { scale: .94, filter: 'brightness(.94)', ease: 'none', scrollTrigger: { trigger: pcs[i + 1], start: 'top bottom', end: 'top 12%', scrub: true } });
        });
      }

      // marquee speeds up with scroll velocity
      const mq = gsap.to('#mq', { xPercent: -25, duration: 22, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: s => { const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 300); gsap.to(mq, { timeScale: 1 + Math.abs(v), duration: .2, overwrite: true }); gsap.to(mq, { timeScale: 1, duration: 1.2, delay: .2 }); gsap.to('#mq', { skewX: -v, duration: .3 }); } });

      gsap.from('footer .big', { yPercent: 60, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

      return () => { removeEventListener('pointermove', tilt); wm.revert(); words.revert(); };
    });
    off.push(() => mm.revert());

    return () => off.forEach(f => f());
  }, []);

  return null;
}
