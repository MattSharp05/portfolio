// Simple drawn stand-ins (mock app windows) for places without a real screenshot.
// They are our own static markup, so they are rendered as HTML strings.
const rep = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const bars = (hs: number[]) => hs.map(h => `<u style="height:${h}%"></u>`).join('');

const mocks: Record<string, () => string> = {
    dashboard: () => `<div class="mk mk-dash"><aside>${rep(6, () => '<i></i>')}</aside><main>
      <div class="mk-kpis">${rep(3, i => `<b><s></s><em>${['12.4k', '68%', '4.9'][i]}</em></b>`)}</div>
      <div class="mk-chart">${bars([38, 52, 46, 70, 58, 84, 66, 92, 74, 61, 88, 79])}</div>
      <div class="mk-rows">${rep(4, () => '<p><i></i><i></i><i></i></p>')}</div></main></div>`,
    chat: () => `<div class="mk mk-chat"><aside>${rep(5, () => '<p><i></i><i></i></p>')}</aside><main>
      <div class="b l"><i></i><i></i></div><div class="b r"><i></i></div><div class="b l"><i></i><i></i><i></i></div>
      <div class="b r"><i></i><i></i></div><div class="mk-input"><i></i><b></b></div></main></div>`,
    assistant: () => `<div class="mk mk-assist"><div class="orb"></div><h6>How can I help with your trip?</h6>
      <div class="chips">${rep(3, () => '<i></i>')}</div><div class="mk-input"><i></i><b></b></div></div>`,
    feedback: () => `<div class="mk mk-board">${rep(3, c => `<div class="col"><h6>${['New', 'Triaged', 'On roadmap'][c]}</h6>${rep(3 - (c === 2 ? 1 : 0), () => '<p><i></i><i></i><b></b></p>')}</div>`)}</div>`,
    ledger: () => `<div class="mk mk-ledger"><div class="mk-kpis">${rep(2, i => `<b><s></s><em>${['$84,210', '$12,904'][i]}</em></b>`)}</div>
      ${rep(6, i => `<p><i></i><i></i><em class="${i % 3 ? '' : 'neg'}">${i % 3 ? '+' : '−'}${(i * 317 + 120).toLocaleString()}</em></p>`)}</div>`,
    site: () => `<div class="mk mk-site"><nav><b></b><i></i><i></i><i></i></nav><h5></h5><h5 class="s"></h5><div class="g">${rep(3, () => '<p></p>')}</div></div>`,
    game: () => `<div class="mk mk-game"><div class="hud"><b>LVL 3</b><b>2,480</b></div>${rep(12, i => `<i style="--x:${(i * 37) % 90 + 5}%;--y:${(i * 53) % 70 + 15}%"></i>`)}<div class="pl"></div></div>`,
    shape: () => `<div class="mk mk-shape"><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/><circle class="p" cx="50" cy="50" r="40"/></svg><em>72%</em></div>
      <div class="rows">${rep(3, () => '<p><i></i><b></b></p>')}</div></div>`,
    workflow: () => `<div class="mk mk-flow"><svg viewBox="0 0 400 220" preserveAspectRatio="none"><path d="M70 110 C130 110 130 50 200 50"/><path d="M70 110 C130 110 130 170 200 170"/><path d="M200 50 C270 50 270 110 330 110"/><path d="M200 170 C270 170 270 110 330 110"/></svg>
      <b style="left:17.5%;top:50%">Plan</b><b style="left:50%;top:22.7%">Build</b><b style="left:50%;top:77.3%">Test</b><b style="left:82.5%;top:50%">Ship</b></div>`,
    race: () => `<div class="mk mk-race"><div class="sky"></div><div class="road"></div><div class="kart"></div><div class="hud"><b>LAP 2/3</b><b>00:48.21</b></div></div>`,
    map: () => `<div class="mk mk-map"><svg viewBox="0 0 300 200" preserveAspectRatio="none"><path class="land" d="M0 140 C60 120 90 160 150 130 S240 90 300 110 V200 H0Z"/><path class="rt" d="M40 150 C90 60 160 170 230 70"/></svg><i style="left:13%;top:75%"></i><i style="left:77%;top:35%"></i>
      <div class="card"><b></b><s></s></div></div>`,
    cards: () => `<div class="mk mk-cards">${rep(3, i => `<div class="c" style="--r:${(i - 1) * 10}deg"><b>${['?', '★', '!'][i]}</b></div>`)}</div>`,
    feedcast: () => `<div class="mk mk-cast"><div class="live">LIVE</div><div class="wave">${bars([30, 60, 45, 80, 55, 90, 40, 70, 50, 85, 35, 65, 75, 45, 60])}</div><div class="dests">${rep(4, () => '<i></i>')}</div></div>`,
    editor: () => `<div class="mk mk-edit"><div class="view"><span></span></div><div class="tl">${rep(3, r => `<p>${rep(4, c => `<i style="flex:${(r + c * 3) % 4 + 1}"></i>`)}</p>`)}<b></b></div></div>`
  };

export function mockHTML(type: string) {
  const m = mocks[type] || mocks.dashboard;
  return `<div class="win"><div class="win-bar"><i></i><i></i><i></i></div>${m()}</div>`;
}
