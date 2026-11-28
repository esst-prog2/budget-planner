// Writes index.html and compositions/*.html for the promo video from the real
// sample statement (demo/sample-statement.xlsx), read by the app's own parser.
// The forint amounts use RATE, the rate the demo fetched on RATE_DAY, so every
// number matches the app's report in assets/report.png.
//   node video/make-scenes.cjs
const fs = require('fs');
const path = require('path');
const { readStatement } = require('../statement');

const RATE = 0.0937375;
const RATE_DAY = '28 NOV 2026';
const OUT = __dirname;

const C = {
  navy: '#1c2b4a', navyDeep: '#142039', paper: '#eef0ea', ink: '#18202f', label: '#4a6352',
  foil: '#c9a85a', violet: '#5b3f8c', green: '#2f6b4f', red: '#b3322b', soft: '#aab6ca',
};
const COLUMNS = [
  { key: 'food', label: 'Food', color: C.green },
  { key: 'goingOut', label: 'Going out', color: C.violet },
  { key: 'unknown', label: 'Unknown', color: C.paper },
  { key: 'other', label: 'Other', color: C.soft },
  { key: 'apart', label: 'Not spending', color: C.foil },
];

const group = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function sheetScene(tx) {
  const ROW = 50;
  const WINDOW = 956;
  const SCROLL = tx.length * ROW - WINDOW + 24;
  const rings = [13, 21, 24];
  const rows = tx.map((t, i) => `
      <div class="s-row" id="s-row-${i}" style="top:${i * ROW}px">
        <span class="c-time">${t.time.slice(0, 16)}</span>
        <span class="c-num">${t.in ? group(t.in) : '0'}</span>
        <span class="c-num">${t.out ? group(t.out) : '0'}</span>
        <span class="c-desc">${esc(t.desc)}</span>
      </div>`).join('');
  const ringSvgs = rings.map((r, k) => `
      <svg class="ring" id="s-ring-${k}" style="top:${r * ROW - 6}px" width="1236" height="${ROW + 12}" viewBox="0 0 1236 ${ROW + 12}">
        <rect x="3" y="3" width="1230" height="${ROW + 6}" rx="22" pathLength="1"/>
      </svg>`).join('');
  const printTweens = tx.map((t, i) => (i < 4 ? '' : `tl.fromTo("#s-row-${i}", {opacity: 0}, {opacity: 1, duration: 0.12, ease: "none"}, ${(0.15 + (i - 4) * 0.045).toFixed(3)});`)).join('\n    ');
  const ringTweens = rings.map((r, k) => `tl.fromTo("#s-ring-${k} rect", {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: 0.45, ease: "power2.out"}, ${(6.0 + k * 0.35).toFixed(2)});`).join('\n    ');
  return `<template>
  <style>
    #root { position: absolute; inset: 0; background: ${C.navy}; font-family: "Inter", sans-serif; }
    #s-caption { position: absolute; left: 96px; top: 300px; width: 470px; }
    .s-cap { position: absolute; left: 0; top: 0; width: 470px; font-family: "Archivo Black", sans-serif; font-size: 78px; line-height: 1.02; letter-spacing: -0.01em; color: ${C.foil}; }
    .s-cap.small { font-size: 60px; }
    #s-sheet { position: absolute; left: 610px; top: 70px; width: 1310px; height: 1010px; background: #fff; box-shadow: 0 24px 48px rgba(4,10,24,.55); }
    #s-head { position: absolute; left: 0; top: 0; right: 0; height: 54px; background: #e7ebe3; border-bottom: 2px solid #c9cfc4; display: flex; align-items: center; font-weight: 700; font-size: 28px; color: ${C.ink}; }
    #s-window { position: absolute; left: 0; top: 54px; right: 0; bottom: 0; overflow: hidden; }
    #s-scroll { position: absolute; left: 0; top: 0; width: 100%; height: ${tx.length * ROW}px; }
    .s-row { position: absolute; left: 0; right: 0; height: ${ROW}px; display: flex; align-items: center; border-bottom: 1px solid #dde1d8; font-size: 28px; color: ${C.ink}; white-space: nowrap; }
    .c-time { width: 300px; padding-left: 18px; font-family: "JetBrains Mono", monospace; font-size: 28px; color: #3b4556; }
    .c-num { width: 190px; text-align: right; padding-right: 22px; font-family: "JetBrains Mono", monospace; font-size: 28px; }
    .c-desc { flex: 1; padding-left: 18px; overflow: hidden; text-overflow: ellipsis; }
    #s-head .c-time, #s-head .c-num { font-family: "Inter", sans-serif; font-size: 28px; color: ${C.ink}; }
    .ring { position: absolute; left: 2px; }
    .ring rect { fill: none; stroke: ${C.red}; stroke-width: 5; stroke-dasharray: 1; stroke-dashoffset: 1; }
  </style>
  <div id="root" data-composition-id="sheet" data-width="1920" data-height="1080">
    <div id="s-sheet" data-layout-allow-overflow>
      <div id="s-head" data-layout-allow-occlusion><span class="c-time">Огноо</span><span class="c-num">Орлого</span><span class="c-num">Зарлага</span><span class="c-desc">Гүйлгээний утга</span></div>
      <div id="s-window">
        <div id="s-scroll">${rows}${ringSvgs}
        </div>
      </div>
    </div>
    <div id="s-caption">
      <div id="s-cap-1" class="s-cap clip" data-start="0" data-duration="3.7"><span>Your bank sends you this.</span></div>
      <div id="s-cap-2" class="s-cap small clip" data-start="3.7" data-duration="2.1"><span>30 rows, in tögrög, with shop codes.</span></div>
      <div id="s-cap-3" class="s-cap small clip" data-start="5.8" data-duration="3.2"><span>Which of it is food, in forints?</span></div>
    </div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${printTweens}
    tl.fromTo("#s-scroll", {y: 0}, {y: -${SCROLL}, duration: 1.7, ease: "power2.inOut"}, 2.0);
    tl.fromTo("#s-cap-1 span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}, 0.05);
    tl.fromTo("#s-cap-2 span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out"}, 3.7);
    tl.fromTo("#s-cap-3 span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out"}, 5.8);
    ${ringTweens}
    tl.fromTo("#s-sheet", {x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)"}, {x: -790, y: 180, scale: 0.42, opacity: 0.2, filter: "blur(6px)", duration: 0.5, ease: "power3.in", transformOrigin: "0% 0%"}, 8.5);
    tl.fromTo("#s-caption", {opacity: 1}, {opacity: 0, duration: 0.2, ease: "power3.in"}, 8.3);
    window.__timelines["sheet"] = tl;
  </script>
</template>
`;
}

function sortScene(tx) {
  const COL_X = 700;
  const COL_W = 224;
  const COL_GAP = 20;
  const SLIP_TOP = 236;
  const SLIP_H = 44;
  const SLIP_STEP = 52;
  const ORIGIN = { x: 400, y: 500 };
  const colOf = (t) => (t.kind === 'spending' ? t.category : 'apart');
  const counts = {};
  const totals = {};
  const slips = [];
  const tweens = [];
  tx.forEach((t, i) => {
    const key = colOf(t);
    const c = COLUMNS.findIndex((col) => col.key === key);
    const k = counts[key] = (counts[key] || 0) + 1;
    const left = COL_X + c * (COL_W + COL_GAP);
    const top = SLIP_TOP + (k - 1) * SLIP_STEP;
    slips.push(`
      <div class="slip" id="slip-${i}" style="left:${left}px;top:${top}px">
        <i style="background:${COLUMNS[c].color}"></i>
        <span class="mnt">${group(t.mnt)} ₮</span><span class="huf">${group(t.huf)} Ft</span>
      </div>`);
    const start = 1.3 + i * 0.19;
    const dx = ORIGIN.x - (left + COL_W / 2);
    const dy = ORIGIN.y - (top + SLIP_H / 2);
    tweens.push(`tl.fromTo("#slip-${i}", {x: ${dx}, y: ${dy}, scale: 0.7, opacity: 0}, {x: 0, y: 0, scale: 1, opacity: 1, duration: 0.6, ease: "power2.inOut"}, ${start.toFixed(2)});`);
    tweens.push(`tl.fromTo("#slip-${i} .mnt", {opacity: 1}, {opacity: 0, duration: 0.12, ease: "none"}, ${(start + 0.3).toFixed(2)});`);
    tweens.push(`tl.fromTo("#slip-${i} .huf", {opacity: 0}, {opacity: 1, duration: 0.12, ease: "none"}, ${(start + 0.3).toFixed(2)});`);
    totals[key] = (totals[key] || 0) + t.huf;
    tweens.push(`tl.to(counters.${key}, {v: ${Math.round(totals[key])}, duration: 0.3, ease: "power2.out", onUpdate: () => show("${key}")}, ${(start + 0.6).toFixed(2)});`);
  });
  const heads = COLUMNS.map((col, c) => `
      <div class="col-head" id="head-${col.key}" style="left:${COL_X + c * (COL_W + COL_GAP)}px"><span>${col.label}</span><b style="background:${col.color}"></b></div>
      <div class="col-total" id="total-${col.key}" style="left:${COL_X + c * (COL_W + COL_GAP)}px">0 Ft</div>`).join('');
  const food = Math.round(totals.food);
  return { html: `<template>
  <style>
    #root { position: absolute; inset: 0; background: ${C.navy}; font-family: "Inter", sans-serif; }
    #o-panel { position: absolute; left: 80px; top: 300px; width: 600px; height: 250px; overflow: hidden; background: #fff; box-shadow: 0 24px 48px rgba(4,10,24,.55); }
    #o-panel img { display: block; width: 600px; height: auto; margin-top: -300px; }
    #o-stamp { position: absolute; left: 150px; top: 140px; padding: 14px 22px; border: 4px solid ${C.violet}; border-radius: 14px; box-shadow: inset 0 0 0 5px ${C.navy}, inset 0 0 0 7px ${C.violet}; background: ${C.navy}; color: #b9a6e0; font-family: "Archivo Black", sans-serif; text-align: center; }
    #o-stamp .rate { font-family: "JetBrains Mono", monospace; font-weight: 600; font-size: 34px; }
    #o-stamp .day { font-size: 28px; letter-spacing: 0.08em; margin-top: 4px; }
    .col-head { position: absolute; top: 160px; width: ${COL_W}px; color: ${C.paper}; font-family: "Archivo Black", sans-serif; font-size: 30px; }
    .col-head b { display: block; height: 6px; margin-top: 10px; }
    .col-total { position: absolute; top: 676px; width: ${COL_W}px; color: ${C.paper}; font-family: "JetBrains Mono", monospace; font-weight: 600; font-size: 30px; border-top: 2px solid rgba(238,240,234,.5); padding-top: 10px; }
    .slip { position: absolute; width: ${COL_W}px; height: ${SLIP_H}px; background: ${C.paper}; color: ${C.ink}; font-family: "JetBrains Mono", monospace; font-size: 28px; box-shadow: 0 6px 14px rgba(4,10,24,.35); }
    .slip i { position: absolute; left: 10px; top: 16px; width: 12px; height: 12px; }
    .slip span { position: absolute; left: 32px; top: 4px; white-space: nowrap; }
    #o-cap, #o-cap-2, #o-cap-3 { position: absolute; left: 96px; top: 900px; width: 1700px; color: ${C.paper}; font-family: "Inter", sans-serif; font-weight: 600; font-size: 40px; }
    #o-cap-2, #o-cap-3 { z-index: 5; left: 0; top: 872px; width: 1920px; height: 208px; padding: 28px 96px 0; background: ${C.navy}; }
    #o-report { position: absolute; left: 402px; top: 96px; width: 1116px; transform-origin: 50% 0%; }
    #o-report-card { padding: 14px; background: #fff; box-shadow: 0 24px 48px rgba(4,10,24,.55); }
    #o-report-card img { display: block; width: 1088px; height: auto; }
  </style>
  <div id="root" data-composition-id="sort" data-width="1920" data-height="1080">
    <div id="o-board">
      <div id="o-panel" data-layout-allow-overflow><img src="assets/import-status.png" alt="The app's Import a bank statement panel: Read 30 transactions (2026-08 to 2026-11)"></div>
      <div id="o-stamp"><div class="rate">1 ₮ = 0.0937 Ft</div><div class="day">${RATE_DAY}</div></div>
      ${heads}
      ${slips.join('')}
    </div>
    <div id="o-cap" class="clip" data-start="1.0" data-duration="7.8"><span>What the import does, slowed down.</span></div>
    <div id="o-report" data-hold><div id="o-report-card"><img src="assets/report.png" alt="The app's monthly report, August to November 2026"></div></div>
    <div id="o-cap-2" class="clip" data-start="9.5" data-duration="2.6"><span>The real report, month by month, in forints.</span></div>
    <div id="o-cap-3" class="clip" data-start="12.2" data-duration="3.6"><span>${group(food)} Ft of food since August. From one Excel file.</span></div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    const counters = { food: {v: 0}, goingOut: {v: 0}, unknown: {v: 0}, other: {v: 0}, apart: {v: 0} };
    const group = (n) => String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, "\\u2009");
    function show(key) { document.getElementById("total-" + key).textContent = group(counters[key].v) + " Ft"; }
    tl.fromTo("#o-panel", {scale: 0.9, opacity: 0.45, filter: "blur(6px)"}, {scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "expo.out"}, 0);
    tl.fromTo("#o-stamp", {scale: 1.25, opacity: 0, rotation: -5}, {scale: 1, opacity: 1, rotation: -5, duration: 0.25, ease: "power4.out"}, 0.75);
    tl.fromTo(".col-head", {opacity: 0, y: 12}, {opacity: 1, y: 0, duration: 0.5, ease: "expo.out", stagger: 0.06}, 0.9);
    tl.fromTo(".col-total", {opacity: 0}, {opacity: 1, duration: 0.3, ease: "none"}, 1.1);
    tl.fromTo("#o-cap span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out"}, 1.0);
    ${tweens.join('\n    ')}
    tl.fromTo("#o-board", {opacity: 1, filter: "blur(0px)", scale: 1}, {opacity: 0, filter: "blur(10px)", scale: 0.96, duration: 0.4, ease: "power3.in", transformOrigin: "50% 40%"}, 8.8);
    tl.fromTo("#o-report", {y: 80, opacity: 0, filter: "blur(8px)", scale: 1}, {y: 0, opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.7, ease: "expo.out"}, 9.0);
    tl.fromTo("#o-cap-2 span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out"}, 9.5);
    tl.to("#o-report", {scale: 1.35, x: 0, y: 20, duration: 0.6, ease: "power2.inOut"}, 11.9);
    tl.fromTo("#o-cap-3 span", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.18, ease: "power4.out"}, 12.2);
    tl.to("#o-report", {opacity: 0, filter: "blur(10px)", duration: 0.3, ease: "power3.in"}, 15.65);
    window.__timelines["sort"] = tl;
  </script>
</template>
`, food };
}

function endScene() {
  return `<template>
  <style>
    #root { position: absolute; inset: 0; background: ${C.navy}; font-family: "Inter", sans-serif; }
    #e-stamp { position: absolute; left: 50%; top: 210px; width: 1160px; margin-left: -580px; padding: 36px 0; border: 6px solid ${C.foil}; border-radius: 22px; box-shadow: inset 0 0 0 8px ${C.navy}, inset 0 0 0 11px ${C.foil}; text-align: center; color: ${C.foil}; font-family: "Archivo Black", sans-serif; font-size: 96px; letter-spacing: 0.02em; white-space: nowrap; }
    #e-sub { position: absolute; left: 0; right: 0; top: 500px; text-align: center; color: ${C.paper}; font-weight: 600; font-size: 44px; }
    #e-cmd { position: absolute; left: 50%; top: 610px; width: 760px; margin-left: -380px; padding: 22px 0; background: ${C.navyDeep}; border-radius: 10px; text-align: center; color: ${C.paper}; font-family: "JetBrains Mono", monospace; font-weight: 600; font-size: 40px; }
    #e-url { position: absolute; left: 0; right: 0; top: 740px; text-align: center; color: ${C.foil}; font-weight: 600; font-size: 40px; }
    #e-note { position: absolute; left: 0; right: 0; top: 850px; text-align: center; color: ${C.soft}; font-size: 28px; }
  </style>
  <div id="root" data-composition-id="end" data-width="1920" data-height="1080">
    <div id="e-stamp">BUDGET PLANNER</div>
    <div id="e-sub">Every tögrög, euro and dollar, counted in forints.</div>
    <div id="e-cmd">node server.js --demo</div>
    <div id="e-url">esst-prog2.github.io/budget-planner</div>
    <div id="e-note">Sample statement: made up, in a real Mongolian bank's format.</div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#e-stamp", {scale: 1.25, opacity: 0, rotation: -3}, {scale: 1, opacity: 1, rotation: -2, duration: 0.28, ease: "power4.out"}, 0.15);
    tl.fromTo("#e-sub", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}, 0.8);
    tl.fromTo("#e-cmd", {opacity: 0, y: 16}, {opacity: 1, y: 0, duration: 0.5, ease: "expo.out"}, 1.3);
    tl.fromTo("#e-url", {opacity: 0, filter: "blur(8px)"}, {opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}, 1.7);
    tl.fromTo("#e-note", {opacity: 0}, {opacity: 1, duration: 0.3, ease: "none"}, 2.1);
    window.__timelines["end"] = tl;
  </script>
</template>
`;
}

function indexHtml() {
  const host = (id, start, dur) => `      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${start}" data-duration="${dur}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: ${C.navy}; }
      #root { position: relative; width: 100%; height: 100%; }
      #bg { position: absolute; inset: 0; background: ${C.navy}; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="30" data-width="1920" data-height="1080">
      <div id="bg"></div>
${host('sheet', 0, 9)}
${host('sort', 9, 16)}
${host('end', 25, 5)}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
}

readStatement(fs.readFileSync(path.join(__dirname, '..', 'demo', 'sample-statement.xlsx'))).then((raw) => {
  const tx = raw.map((t) => ({
    time: t.time, in: t.moneyIn, out: t.moneyOut, desc: t.description, kind: t.kind, category: t.category || null,
    mnt: t.moneyIn || t.moneyOut, huf: Math.round((t.moneyIn || t.moneyOut) * RATE * 100) / 100,
  }));
  fs.mkdirSync(path.join(OUT, 'compositions'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'compositions', 'sheet.html'), sheetScene(tx));
  const sort = sortScene(tx);
  fs.writeFileSync(path.join(OUT, 'compositions', 'sort.html'), sort.html);
  fs.writeFileSync(path.join(OUT, 'compositions', 'end.html'), endScene());
  fs.writeFileSync(path.join(OUT, 'index.html'), indexHtml());
  console.log('wrote 4 files;', tx.length, 'transactions; food total', sort.food, 'Ft');
});
