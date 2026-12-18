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


const LIME_T = '#7d9400', BLUE_T = '#1c8fc0';
S.broll = { build: sh => `<div class="shade-top"></div>${header()}
    <div class="typechip an" data-fx="left" data-d=".05">${chip(sh.tag)}</div>
    <div class="big an" data-fx="up" data-d=".12" style="top:400px;font-size:104px;color:#fff">${sh.big}</div>
    ${sh.big2 ? `<div class="big an" data-fx="up" data-d=".3" style="top:520px;font-size:96px;color:var(--ball)">${sh.big2}</div>` : ''}` };

// opening: title + racquet revealing mains then crosses
S.intro = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('TENNIS STRINGS 101 · SPECIAL 02')}</div>
    <div class="big an" data-fx="pop" data-d=".1" style="top:360px;font-size:132px;color:var(--ball)">10 สูตร Hybrid</div>
    <div class="big an" data-fx="up" data-d=".25" style="top:520px;font-size:92px">Wilson × Luxilon</div>
    <div class="note an" data-fx="up" data-d=".5" style="top:650px;text-align:left;font-size:28px;opacity:.9">ตัวเลขคือลำดับในคลิป ไม่ใช่อันดับยอดขาย · ไม่ใช่สูตรรับรองจากแบรนด์</div>
    <div id="lm" style="position:absolute;left:60px;top:740px;opacity:0">${mchip('สีเขียว = เส้นตั้ง', MAIN, 'font-size:32px')}</div>
    <div id="lc" style="position:absolute;right:60px;top:740px;opacity:0">${mchip('สีฟ้า = เส้นนอน', CROSS, 'font-size:32px')}</div>${svgLayer('rk')}`,
  update(sh, l) { const vo = sh.a + l;
    document.getElementById('rk').innerHTML = racket(540, 1060, .42, (vo - sh.M) / 1.3, (vo - sh.C) / 1.2);
    const f = (id, x) => { const e = document.getElementById(id); e.style.opacity = clamp(x); e.style.transform = `translateY(${(1 - eo(x)) * 20}px)`; };
    f('lm', (vo - sh.M) / .35); f('lc', (vo - sh.C) / .35); }
};

const SLOT = { mains: { x: 60, lab: 'เส้นตั้ง · MAINS', col: MAIN }, crosses: { x: 555, lab: 'เส้นนอน · CROSSES', col: CROSS } };
function slotCard(slot, it, id, extra = '') {
  const s = SLOT[slot];
  return `<div id="${id}" class="card" style="left:${s.x}px;top:380px;width:465px;height:500px;${extra}">
    <div style="position:absolute;left:16px;top:14px;z-index:2">${mchip(s.lab, s.col, 'font-size:24px;padding:4px 16px 6px')}</div>
    <div class="img" style="padding:58px 34px 10px"><img src="${it.img}"></div>
    <div class="lab" style="padding:4px 18px 14px"><em style="font-size:32px">${it.name}</em>
      <i style="display:block;font-style:normal;font-family:Anuphan;font-weight:500;font-size:19px;opacity:.55">ภาพ: Wilson Thailand</i></div></div>`;
}
const emptySlot = (slot, txt) => `<div class="card" style="left:${SLOT[slot].x}px;top:380px;width:465px;height:500px;background:rgba(255,255,255,.08);border:4px dashed rgba(255,255,255,.55);box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff">
    <div class="kanit" style="font-weight:800;font-size:150px;line-height:1;color:var(--ball)">?</div><div class="kanit" style="font-weight:600;font-size:30px;text-align:center;padding:0 20px">${txt}</div></div>`;

S.groupA = {   // pairs 01–03 share the cross string
  build: () => { const sgp = PRODUCTS[0].items[1];
    return base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('สูตร 01–03')}</div>
      <div class="an" data-fx="right" data-d=".1" style="position:absolute;right:70px;top:300px">${chip('โพลี × ซินเธติกกัต', 'rgba(255,255,255,.14)', '#fff', 'border:3px solid #fff;font-size:26px')}</div>
      <div class="an" data-fx="up" data-d=".2">${emptySlot('mains', 'เปลี่ยนเส้นตั้ง 3 แบบ')}</div>
      <div class="an" data-fx="pop" data-d=".4">${slotCard('crosses', sgp, 'x0')}</div>
      <div class="big an" data-fx="up" data-d=".9" style="top:910px;font-size:54px;text-align:center">เส้นนอนเดิมทั้ง 3 คู่</div>
      <div class="an" data-fx="up" data-d="1.3" style="position:absolute;left:0;right:0;top:1000px;text-align:center">${chip('เส้นตั้ง = นิสัยหลักของหน้าไม้', YEL, NAVY, 'font-size:30px')}</div>`; }
};
S.groupB = {   // pairs 04–06 share the main string
  build: () => { const sen = PRODUCTS[3].items[0], c = [PRODUCTS[3].items[1], PRODUCTS[4].items[1], PRODUCTS[5].items[1]];
    let h = base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('สูตร 04–06')}</div>
      <div class="an" data-fx="right" data-d=".1" style="position:absolute;right:70px;top:300px">${chip('มัลติ × โพลี', 'rgba(255,255,255,.14)', '#fff', 'border:3px solid #fff;font-size:26px')}</div>
      <div class="an" data-fx="pop" data-d="1.9">${slotCard('mains', sen, 'x0')}</div>
      <div class="an" data-fx="up" data-d="4.2" style="position:absolute;left:555px;top:380px;width:465px">
        <div style="margin-bottom:10px">${mchip('เส้นนอน: เลือก 1 จาก 3', CROSS, 'font-size:24px;padding:4px 16px 6px')}</div>`;
    c.forEach(it => { h += `<div class="card" style="position:relative;left:0;top:0;width:465px;height:140px;margin-bottom:12px;display:grid;grid-template-columns:140px 1fr;align-items:center">
        <img src="${it.img}" style="width:120px;height:120px;object-fit:contain;margin:10px"><div class="kanit" style="font-weight:700;font-size:30px;color:${NAVY};padding-right:12px">${it.name}</div></div>`; });
    return h + `</div><div class="big an" data-fx="up" data-d="2.4" style="top:910px;font-size:54px;text-align:center">เส้นตั้งเดิมทั้ง 3 คู่</div>
      <div class="an" data-fx="up" data-d="2.8" style="position:absolute;left:0;right:0;top:1000px;text-align:center">${chip('มัลติอยู่เส้นตั้ง → นุ่ม แรงส่งดี', YEL, NAVY, 'font-size:30px')}</div>`; }
};

S.pair = {
  build(sh) { const p = PRODUCTS[sh.p], one = p.items.length === 1;
    let h = base() + `<div class="typechip an" data-fx="left" data-d="0">${chip(`สูตร ${p.id} / 10`)}</div>
      <div class="an" data-fx="right" data-d=".1" style="position:absolute;right:70px;top:300px">${one ? chip('ชุดสำเร็จ · ซองเดียว', '#2E9E4F', '#fff', 'font-size:26px') : chip(p.group, 'rgba(255,255,255,.14)', '#fff', 'border:3px solid #fff;font-size:26px')}</div>`;
    if (one) {
      const it = p.items[0];
      h += `<div class="card an" data-fx="pop" data-d=".1" style="left:250px;top:380px;width:580px;height:500px"><div class="img" style="padding:24px 40px 8px"><img src="${it.img}"></div>
        <div class="lab" style="padding:4px 18px 14px"><em style="font-size:34px">${it.name}</em><i style="display:block;font-style:normal;font-family:Anuphan;font-weight:500;font-size:19px;opacity:.55">ภาพ: Wilson Thailand</i></div></div>`;
      if (p.soldout) h += `<div class="an" data-fx="up" data-d=".6" style="position:absolute;left:0;right:0;top:845px;text-align:center">${chip('ณ 18 ธ.ค. 2569 เว็บ Wilson Thailand แจ้งสินค้าหมด · เช็กสต็อกก่อนสั่ง', '#F0AAF0', NAVY, 'font-size:24px')}</div>`;
    } else {
      ['mains', 'crosses'].forEach((slot, k) => { const fixed = p.fixed === slot;
        h += fixed ? slotCard(slot, p.items[k], 's' + k) : `<div class="an" data-fx="${slot === 'mains' ? 'left' : 'right'}" data-d="${p.fixed ? .15 : .1 + k * .25}">${slotCard(slot, p.items[k], 's' + k)}</div>`; });
    }
    h += `<div id="hl" style="position:absolute;left:60px;right:60px;top:${one ? 905 : 900}px;height:72px;border-radius:20px;background:#fff;color:${NAVY};display:flex;align-items:center;justify-content:center;gap:14px;opacity:0">
      <span class="kanit" style="font-weight:700;font-size:32px">${'✓ ' + p.hl}</span></div>${svgLayer('rk')}`;
    return h;
  },
  update(sh, l) { const vo = sh.a + l, p = PRODUCTS[sh.p];
    const pm = p.fixed === 'mains' ? 1 : (vo - sh.M) / 1.2, pc = p.fixed === 'crosses' ? 1 : (vo - sh.C) / 1.1;
    const o = clamp(l / .4);
    document.getElementById('rk').innerHTML = `<g opacity="${o}">${racket(540, 1140, .38, pm, pc)}</g>`;
    const e = document.getElementById('hl'), x = (vo - sh.H) / .35; e.style.opacity = clamp(x); e.style.transform = `translateY(${(1 - eo(x)) * 20}px)`; }
};

const TILE = ['#DDF247', '#F5C65A', '#FFFFFF', '#2E9E4F', '#F0AAF0'];
S.summary = {
  build(sh) { const L = PRODUCTS.slice(sh.page * 5, sh.page * 5 + 5);
    let h = base() + `<div class="big an" data-fx="up" data-d="0" style="top:280px;font-size:62px">10 สูตร Hybrid · Wilson × Luxilon</div>
      <div class="an" data-fx="up" data-d=".1" style="position:absolute;left:60px;top:366px;display:flex;gap:10px">${chip('🔖 SAVE ไว้บอกช่าง', YEL, NAVY, 'font-size:26px;padding:6px 18px 8px')}${mchip('■ เส้นตั้ง', MAIN, 'font-size:26px')}${mchip('■ เส้นนอน', CROSS, 'font-size:26px')}</div>
      <div class="an" data-fx="up" data-d=".1" style="position:absolute;right:60px;top:366px"><span class="chip" style="font-size:26px;padding:6px 18px 8px;border:3px solid #fff">${sh.page + 1}/2</span></div>`;
    L.forEach((p, i) => { const c = TILE[i];
      h += `<div class="row an" data-fx="left" data-d="${.15 + i * .1}" style="top:${440 + i * 142}px;height:128px;grid-template-columns:96px 1fr 190px">
        <div class="n" style="background:${c};font-size:40px;color:${c === '#2E9E4F' ? '#fff' : NAVY}">${p.id}</div>
        <div class="c" style="padding:8px 18px 10px"><p style="font-family:Kanit;font-weight:700;font-size:30px;line-height:1.3;opacity:1"><span style="color:${LIME_T}">■</span> ${p.mains}<br><span style="color:${BLUE_T}">■</span> ${p.crosses}</p></div>
        <div style="text-align:right;padding-right:22px" class="kanit"><div style="font-weight:700;font-size:24px;color:${p.set ? '#2E9E4F' : '#b07d10'}">${p.set ? 'ชุดสำเร็จ' : 'ซื้อ 2 ซอง'}</div>
          <div style="font-weight:800;font-size:24px;color:#2459C9">${p.tag}</div></div></div>`; });
    h += `<div class="note" style="top:1150px;font-size:22px;opacity:.85">ฟีลเป็นแนวโน้มทั่วไป ขึ้นกับความตึงและไม้ · ลิงก์ร้านในแคปชัน</div>
      <div id="ask" style="position:absolute;left:60px;right:60px;top:1196px;height:130px;border-radius:26px;background:var(--ball);color:var(--navy);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:42px">💬 เพื่อน ๆ ใช้คู่ไหนกันอยู่?</div><div class="kanit" style="font-weight:600;font-size:30px">คอมเมนต์มาแชร์กันหน่อยค่ะ 👇</div></div>
      <div id="cta" style="position:absolute;left:60px;right:60px;top:1196px;height:130px;border-radius:26px;background:var(--navy);border:3px solid var(--ball);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:42px;letter-spacing:4px;color:var(--ball)">LIKE · SHARE · FOLLOW</div>
        <div class="kanit" style="font-weight:600;font-size:32px">TikTok @lifeat15_love &nbsp;·&nbsp; FB · IG @lifeat15love</div></div>`;
    return h;
  },
  update(sh, l) { const vo = sh.a + l, up = (id, x) => { const e = document.getElementById(id); e.style.opacity = clamp(x); e.style.transform = `translateY(${(1 - eo(x)) * 40}px)`; };
    if (sh.ask) up('ask', (vo - sh.ask) / .4);
    if (sh.cta) up('cta', (vo - sh.cta) / .45); }
};
