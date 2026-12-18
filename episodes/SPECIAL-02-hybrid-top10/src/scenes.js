// SPECIAL 02 scenes — loaded by index.html after the shared helpers (base, chip, animate, svgLayer ...).
const S = {};
const MAIN = '#DAFA52', CROSS = '#6CDAFF', FACE = '#06142A';   // stringbed colours from visuals/NN.svg (green mains, blue crosses)
const T = (txt, x, y, size, color = '#fff', anchor = 'middle', weight = 700, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="Kanit" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" ${extra}>${txt}</text>`;
const mchip = (txt, bg, extra = '') => chip(txt, bg, NAVY, `font-size:28px;padding:6px 22px 8px;${extra}`);

// Racquet from visuals/NN.svg (same geometry: 16 mains × 19 crosses, handle pointing down).
// pm / pc = 0..1 progress of mains / crosses; the over-under marks at the crossings show only once every cross is in.
function racket(cx, cy, s, pm, pc) {
  let g = `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="M-183 245 Q-60 351 -20 470H20 Q60 351 183 245M0 470V538" stroke="url(#rim)" fill="none" stroke-width="29"/>
    <rect x="-33" y="465" width="66" height="85" rx="9" fill="#d8e6fc"/>
    <g clip-path="url(#face)"><rect x="-275" y="-335" width="550" height="670" fill="${FACE}"/>`;
  for (let i = 0; i < 16; i++) { const x = -240 + i * 32, p = eo(clamp((pm - i * .035) / .45));
    if (p > 0) g += `<line x1="${x}" y1="-335" x2="${x}" y2="${-335 + 670 * p}" stroke="${MAIN}" stroke-width="6"/>`; }
  for (let j = 0; j < 19; j++) { const y = -288 + j * 32, p = eo(clamp((pc - j * .03) / .46));
    if (p > 0) g += `<line x1="-275" y1="${y}" x2="${-275 + 550 * p}" y2="${y}" stroke="${CROSS}" stroke-width="6"/>`; }
  if (pc >= 1) { let d = ''; for (let i = 0; i < 16; i++) for (let j = 0; j < 19; j++) if ((i + j) % 2 === 0) d += `M${-240 + i*32} ${-293 + j*32}v10`;
    g += `<path d="${d}" stroke="${MAIN}" stroke-width="6"/>`; }
  g += `</g><ellipse rx="280" ry="340" fill="none" stroke="url(#rim)" stroke-width="24"/></g>`;
  return `<defs><clipPath id="face"><ellipse rx="272" ry="332"/></clipPath><linearGradient id="rim"><stop stop-color="#788ca3"/><stop offset=".45" stop-color="#f8ffff"/><stop offset="1" stop-color="#91aad1"/></linearGradient></defs>` + g;
}

S.broll = { build: sh => sh.title ? `<div class="shade-top" style="height:1200px;background:linear-gradient(180deg,rgba(10,22,48,.82),rgba(10,22,48,.55) 60%,rgba(10,22,48,0))"></div>${header()}
    <div class="typechip an" data-fx="left" data-d=".05">${chip('TENNIS STRINGS 101 · SPECIAL 02')}</div>
    <div class="big an" data-fx="pop" data-d=".1" style="top:420px;font-size:150px;color:var(--ball)">10 คู่เอ็น</div>
    <div class="big an" data-fx="up" data-d=".25" style="top:590px;font-size:112px">Hybrid ที่น่าลอง</div>
    <div class="note an" data-fx="up" data-d=".6" style="top:760px;text-align:left;font-size:30px;opacity:.9">ตัวเลขคือลำดับคิวในคลิป ไม่ใช่อันดับยอดขาย</div>`
  : `<div class="shade-top"></div>${header()}
    <div class="typechip an" data-fx="left" data-d=".05">${chip(sh.tag)}</div>
    <div class="big an" data-fx="up" data-d=".12" style="top:400px;font-size:104px;color:#fff">${sh.big}</div>
    ${sh.big2 ? `<div class="big an" data-fx="up" data-d=".3" style="top:520px;font-size:104px;color:var(--ball)">${sh.big2}</div>` : ''}` };

S.legend = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:300px;font-size:76px">สีบอกแนวเอ็น</div>
    <div id="lm" style="position:absolute;left:70px;top:420px;opacity:0">${mchip('สีเขียว = เส้นตั้ง · MAINS', MAIN, 'font-size:34px')}</div>
    <div id="lc" style="position:absolute;left:70px;top:490px;opacity:0">${mchip('สีฟ้า = เส้นนอน · CROSSES', CROSS, 'font-size:34px')}</div>
    ${svgLayer('rk')}<div class="note" style="top:1300px;font-size:24px">ภาพอธิบาย 16×19 · ด้ามชี้ลง · ไม่ใช่สีสินค้าจริง</div>`,
  update(sh, l) { const vo = sh.a + l, pm = (vo - sh.M) / 1.4, pc = (vo - sh.C) / 1.3;
    document.getElementById('rk').innerHTML = racket(540, 930, .62, pm, pc);
    const f = (id, x) => { const e = document.getElementById(id); e.style.opacity = clamp(x); e.style.transform = `translateX(${(1 - eo(x)) * -60}px)`; };
    f('lm', (vo - sh.M) / .35); f('lc', (vo - sh.C) / .35); }
};

S.pair = {
  build(sh) { const p = PRODUCTS[sh.p];
    return base() + `
    <div class="typechip an" data-fx="left" data-d="0">${chip(`HYBRID ${p.id} / 10`)}</div>
    <div class="an" data-fx="right" data-d=".1" style="position:absolute;right:70px;top:300px">${chip(p.group, 'rgba(255,255,255,.14)', '#fff', 'border:3px solid #fff;font-size:28px')}</div>
    <div id="pc" class="card" style="left:150px;top:390px;width:780px;height:900px;transform-origin:0 0">
      <div class="img" style="padding:34px"><img src="${p.img}"></div>
      <div class="lab"><b>${p.brand}</b><em style="font-size:46px">${p.name}</em>
        <i style="display:block;font-style:normal;font-family:Anuphan;font-weight:500;font-size:22px;opacity:.55;margin-top:4px">ภาพ: ${p.credit}</i></div></div>
    <div id="rm" style="position:absolute;left:60px;width:470px;top:1010px;opacity:0">${mchip('เส้นตั้ง · MAINS', MAIN)}<div class="kanit" style="font-weight:700;font-size:38px;margin-top:8px;line-height:1.1">${p.mains}</div></div>
    <div id="rx" style="position:absolute;left:560px;width:460px;top:1010px;opacity:0">${mchip('เส้นนอน · CROSSES', CROSS)}<div class="kanit" style="font-weight:700;font-size:38px;margin-top:8px;line-height:1.1">${p.crosses}</div></div>
    <div id="hl" style="position:absolute;left:60px;right:60px;top:1172px;height:84px;border-radius:22px;background:#fff;color:${NAVY};display:flex;align-items:center;gap:18px;padding:0 26px;opacity:0">
      ${chip(p.hk, YEL, NAVY, 'font-size:28px;padding:4px 20px 6px')}<span class="kanit" style="font-weight:700;font-size:36px">${p.hl}</span></div>
    ${svgLayer('rk')}`;
  },
  update(sh, l) { const vo = sh.a + l, pc = document.getElementById('pc');
    const a = l / .45; pc.style.opacity = clamp(a * 1.6);
    const k = eio((vo - sh.B) / .55), sA = .82 + .18 * back(a), sB = 510 / 780;
    const s = k > 0 ? 1 + (sB - 1) * k : sA, x = 360 * k;
    pc.style.transform = `translate(${x}px,0) scale(${s})`;
    const on = (id, t) => { const e = document.getElementById(id), x2 = (vo - t) / .35; e.style.opacity = clamp(x2); e.style.transform = `translateY(${(1 - eo(x2)) * 24}px)`; };
    on('rm', sh.M); on('rx', sh.C); on('hl', sh.H);
    const rk = document.getElementById('rk');
    if (vo < sh.B + .2) rk.innerHTML = ''; else { const o = clamp((vo - sh.B - .2) / .35);
      rk.innerHTML = `<g opacity="${o}">${racket(270, 650 + (1 - eo(o)) * 40, .6, (vo - sh.M) / 1.3, (vo - sh.C) / 1.2)}</g>`; }
  }
};

const TILE = ['#DDF247', '#F5C65A', '#FFFFFF', '#2E9E4F', '#F0AAF0'];
S.summary = {
  build(sh) { const L = PRODUCTS.slice(sh.page * 5, sh.page * 5 + 5);
    let h = base() + `<div class="big an" data-fx="up" data-d="0" style="top:280px;font-size:64px">10 คู่เอ็น Hybrid ที่น่าลอง</div>
      <div class="an" data-fx="up" data-d=".1" style="position:absolute;left:60px;top:370px">${chip('🔖 SAVE ไว้บอกช่าง', YEL, NAVY, 'font-size:28px')}</div>
      <div class="an" data-fx="up" data-d=".1" style="position:absolute;right:60px;top:370px;display:flex;gap:12px">${mchip('● เส้นตั้ง', MAIN)}${mchip('● เส้นนอน', CROSS)}<span class="chip" style="font-size:28px;padding:6px 18px 8px;border:3px solid #fff">${sh.page + 1}/2</span></div>`;
    L.forEach((p, i) => { const c = TILE[i];
      h += `<div class="row an" data-fx="left" data-d="${.15 + i * .1}" style="top:${450 + i * 146}px;height:132px;grid-template-columns:110px 1fr">
        <div class="n" style="background:${c};font-size:44px;color:${c === '#2E9E4F' ? '#fff' : NAVY}">${p.id}</div>
        <div class="c" style="padding:10px 22px 12px"><h3 style="font-size:34px">${p.name}</h3>
          <p style="font-size:25px;line-height:1.25"><span style="color:#7d9400">■</span> ${p.mains} &nbsp;<span style="color:#1c8fc0">■</span> ${p.crosses}</p></div></div>`; });
    h += `<div id="ask" style="position:absolute;left:60px;right:60px;top:1196px;height:130px;border-radius:26px;background:var(--ball);color:var(--navy);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:42px">💬 ใช้เอ็น Hybrid คู่ไหนกันอยู่?</div><div class="kanit" style="font-weight:600;font-size:30px">คอมเมนต์มาแชร์กันหน่อยค่ะ 👇</div></div>
      <div id="cta" style="position:absolute;left:60px;right:60px;top:1196px;height:130px;border-radius:26px;background:var(--navy);border:3px solid var(--ball);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:42px;letter-spacing:4px;color:var(--ball)">LIKE · SHARE · FOLLOW</div>
        <div class="kanit" style="font-weight:600;font-size:32px">TikTok @lifeat15_love &nbsp;·&nbsp; FB · IG @lifeat15love</div></div>`;
    return h;
  },
  update(sh, l) { const vo = sh.a + l, up = (id, x) => { const e = document.getElementById(id); e.style.opacity = clamp(x); e.style.transform = `translateY(${(1 - eo(x)) * 40}px)`; };
    if (sh.ask) up('ask', (vo - sh.ask) / .4);
    if (sh.cta) up('cta', (vo - sh.cta) / .45); }
};
