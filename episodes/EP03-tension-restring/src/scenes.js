// EP03 scenes — loaded by index.html after the shared helpers (base, chip, shape, animate, svgLayer, ARROW...).
const S = {};
const T = (txt, x, y, size, color = '#fff', anchor = 'middle', weight = 700, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="Kanit" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" ${extra}>${txt}</text>`;
const note = (txt, top, d = .8, size = 26) => `<div class="note an" data-fx="up" data-d="${d}" style="top:${top}px;font-size:${size}px">${txt}</div>`;

S.broll = { build: sh => `<div class="shade-top"></div>${header()}
  <div class="typechip an" data-fx="left" data-d=".05">${chip(sh.tag)}</div>
  <div class="big an" data-fx="up" data-d=".12" style="top:400px;font-size:104px;color:#fff">${sh.big}</div>
  ${sh.big2 ? `<div class="big an" data-fx="up" data-d=".3" style="top:520px;font-size:104px;color:var(--ball)">${sh.big2}</div>` : ''}` };

S.versus = {
  build: () => base() + `
    <div class="an kanit" data-fx="up" data-d="0" style="position:absolute;left:70px;top:300px;font-weight:600;font-size:34px;color:var(--ball)">TENNIS STRINGS 101 · ตอนจบ</div>
    <div class="big an" data-fx="up" data-d=".05" style="top:350px;font-size:96px">ขึ้นกี่ปอนด์ดี?</div>
    <div class="lbl an" data-fx="pop" data-d=".2" style="left:70px;width:440px;top:560px"><div style="font-size:230px;font-weight:800;line-height:1">45</div><div style="font-size:40px">เรา · ปอนด์ (lbs)</div></div>
    <div class="lbl an" data-fx="pop" data-d=".4" style="left:570px;width:440px;top:560px;color:var(--ball)"><div style="font-size:230px;font-weight:800;line-height:1">55</div><div style="font-size:40px">เพื่อน · ปอนด์ (lbs)</div></div>
    <div class="big an" data-fx="pop" data-d=".6" style="top:640px;font-size:90px;text-align:center;opacity:.9">vs</div>
    <div class="note an" data-fx="up" data-d="1.0" style="top:950px;font-size:38px;opacity:.95">ใครเลือกถูก?</div>`
};

// racket drawn with the throat label; camera pushes into the throat
function racketSVG(cx, cy, s, label) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <ellipse cx="0" cy="-330" rx="230" ry="300" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="24"/>
    <clipPath id="rh"><ellipse cx="0" cy="-330" rx="218" ry="288"/></clipPath><g clip-path="url(#rh)" stroke="${YEL}" stroke-opacity=".75">
      ${Array.from({length: 15}, (_, i) => `<line x1="${-210 + i*30}" y1="-640" x2="${-210 + i*30}" y2="-20" stroke-width="6"/>`).join('')}
      ${Array.from({length: 19}, (_, j) => `<line x1="-240" y1="${-600 + j*30}" x2="240" y2="${-600 + j*30}" stroke="#fff" stroke-opacity=".6" stroke-width="5"/>`).join('')}</g>
    <path d="M -70 -40 L -40 160 L -40 330 M 70 -40 L 40 160 L 40 330 M -70 -40 Q 0 40 70 -40" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/>
    <rect x="-46" y="320" width="92" height="300" rx="18" fill="#13284A" stroke="#fff" stroke-width="8"/>
    ${label ? `<rect x="-52" y="62" width="104" height="58" rx="8" fill="#13284A" stroke="#fff" stroke-width="2"/>
      <text x="0" y="84" fill="${YEL}" font-family="Kanit" font-weight="700" font-size="13" text-anchor="middle">STRING TENSION</text>
      <text x="0" y="108" fill="#fff" font-family="Kanit" font-weight="800" font-size="19" text-anchor="middle">45–55 lbs</text>` : ''}</g>`;
}
S.throat = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('พลิกดูที่คอไม้')}</div>${svgLayer('th')}
    <div id="tl" class="lbl" style="left:70px;right:70px;top:1110px;font-size:56px;opacity:0">มองหา <span style="color:var(--ball)">“STRING TENSION”</span></div>
    ${note('ตัวอย่างไม้ที่ระบุช่วง 45–55 lbs · ไม้แต่ละรุ่นระบุไม่เท่ากัน', 1210, 2.4)}`,
  update(sh, l) { const z = eio((l - 1.4) / 1.6), s = .8 + z * 2.6, cy = 900 - z * 520;
    document.getElementById('th').innerHTML = `<clipPath id="ar2"><rect x="0" y="360" width="1080" height="720"/></clipPath><g clip-path="url(#ar2)">${racketSVG(540, cy, s, true)}</g>
      <rect x="${540 - 60*s}" y="${cy + 54*s}" width="${120*s}" height="${74*s}" rx="${10*s}" fill="none" stroke="${YEL}" stroke-width="8" opacity="${clamp((l - 2.6) / .4)}"/>`;
    const t = document.getElementById('tl'); t.style.opacity = clamp((l - 2.0) / .4); }
};
S.range = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('ค่ากลางของช่วง')}</div>${svgLayer('rg')}
    <div id="eq" class="big" style="top:930px;font-size:84px;text-align:center;opacity:0">(45 + 55) ÷ 2 = <span style="color:var(--ball)">50</span></div>
    ${note('ช่วงตัวอย่าง 45–55 lbs', 1060, 2.6, 30)}`,
  update(sh, l) { const x0 = 150, x1 = 930, y = 700, m = eio((l - .6) / 2.0);
    const xa = x0 + (540 - x0) * m, xb = x1 - (x1 - 540) * m;
    let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
    for (let v = 45; v <= 55; v++) { const x = x0 + (v - 45) * (x1 - x0) / 10; s += `<line x1="${x}" y1="${y - (v % 5 ? 18 : 34)}" x2="${x}" y2="${y + (v % 5 ? 18 : 34)}" stroke="#fff" stroke-width="${v % 5 ? 4 : 7}"/>`; }
    s += T('45', x0, y - 70, 70) + T('55', x1, y - 70, 70) + `<g opacity="${clamp((l - 2.4) / .4)}">${T('50', 540, y - 70, 90, YEL, 'middle', 800)}</g>`;
    s += `<circle cx="${xa}" cy="${y}" r="30" fill="${YEL}" stroke="#13284A" stroke-width="6"/><circle cx="${xb}" cy="${y}" r="30" fill="${YEL}" stroke="#13284A" stroke-width="6"/>`;
    document.getElementById('rg').innerHTML = s;
    const e = document.getElementById('eq'); e.style.opacity = clamp((l - 1.8) / .4); e.style.transform = `translateY(${(1 - eo((l - 1.8) / .5)) * 30}px)`; }
};
S.machine = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('ตัวเลขที่บอกช่าง')}</div>${svgLayer('mc')}
    <div class="big an" data-fx="up" data-d=".9" style="top:1000px;font-size:62px;text-align:center">= แรงดึงที่ตั้งบนเครื่อง</div>
    <div class="big an" data-fx="up" data-d="1.3" style="top:1080px;font-size:62px;text-align:center;color:var(--ball)">ตอนขึ้นเอ็น</div>`,
  update(sh, l) { const p = eio((l - .2) / 1.4), xs = 330 + p * 160, read = Math.round(10 + 40 * p);
    let s = `<rect x="90" y="560" width="900" height="300" rx="34" fill="rgba(19,40,74,.55)" stroke="#fff" stroke-width="6"/>
      <line x1="130" y1="710" x2="${xs}" y2="710" stroke="${YEL}" stroke-width="12"/>
      <rect x="${xs}" y="660" width="120" height="100" rx="16" fill="#fff"/>
      <line x1="${xs + 120}" y1="710" x2="${xs + 260}" y2="710" stroke="#fff" stroke-width="8" marker-end="url(#ar)"/>
      <rect x="720" y="600" width="230" height="140" rx="18" fill="#13284A" stroke="${YEL}" stroke-width="5"/>
      ${T(read + ' lbs', 835, 690, 58, YEL, 'middle', 800)}${T('TENSION', 835, 728, 22, '#fff', 'middle', 600)}
      ${T('เครื่องขึ้นเอ็น (ภาพประกอบ)', 540, 830, 28, '#fff', 'middle', 500, 'opacity=".75"')}`;
    document.getElementById('mc').innerHTML = ARROW + s; }
};
S.startTitle = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:330px;font-size:104px">เริ่มลอง</div>
    <div class="big an" data-fx="up" data-d=".15" style="top:450px;font-size:104px;color:var(--ball)">ที่เท่าไหร่?</div>
    <div class="an" data-fx="up" data-d=".6" style="position:absolute;left:70px;top:640px">${chip('แนวทาง: Tennis Warehouse', '#fff', NAVY, 'font-size:40px')}</div>
    <div class="note an" data-fx="up" data-d="1.0" style="top:760px;font-size:34px;text-align:left;opacity:.9">สำหรับไม้ที่เพิ่งลอง · ขึ้นเอ็นแบบเดียวทั้งหน้าไม้</div>
    <svg class="an" data-fx="pop" data-d=".35" style="position:absolute;inset:0" viewBox="0 0 1080 1920">
      <circle cx="540" cy="1080" r="190" fill="${YEL}"/>
      <path d="M 372 990 Q 425 1080 372 1170 M 708 990 Q 655 1080 708 1170" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>
      ${T('? lbs', 540, 1110, 84, NAVY, 'middle', 800)}</svg>`
};
S.startSplit = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('ไม้ตัวอย่าง 45–55 lbs')}</div>
    <div class="card an" data-fx="pop" data-d=".1" style="left:70px;top:400px;width:455px;height:700px;padding:36px 30px;color:${NAVY};display:block">
      <div class="kanit" style="font-weight:700;font-size:38px;line-height:1.25">Synthetic Gut<br>Multifilament<br>Natural Gut</div>
      <div class="kanit" style="margin-top:20px;font-weight:600;font-size:30px;opacity:.7">เริ่มที่ค่ากลาง</div>
      <div class="kanit" style="font-weight:800;font-size:170px;line-height:1.1;color:#2459C9">50</div><div class="kanit" style="font-weight:600;font-size:34px">lbs</div></div>
    <div id="pc" class="card" style="left:555px;top:400px;width:455px;height:700px;padding:36px 30px;color:${NAVY};display:block;opacity:0">
      <div class="kanit" style="font-weight:700;font-size:38px;line-height:1.25">Polyester<br><span style="font-weight:500;font-size:30px;opacity:.7">มักแข็งกว่า</span></div>
      <div class="kanit" style="margin-top:62px;font-weight:600;font-size:30px;opacity:.7">ต่ำกว่าค่ากลาง 2 lbs</div>
      <div id="pv" class="kanit" style="font-weight:800;font-size:170px;line-height:1.1;color:#2459C9">50</div><div class="kanit" style="font-weight:600;font-size:34px">lbs <span id="pm" style="background:${YEL};padding:2px 14px;border-radius:12px;opacity:0">−2</span></div></div>
    ${note('ที่มา: Tennis Warehouse · เป็นจุดเริ่มต้น ไม่ใช่ค่าที่ถูกสำหรับทุกคน', 1130, 1.0, 26)}`,
  update(sh, l) { const vo = sh.a + l, c = document.getElementById('pc'), q = (vo - 26.66) / .45;
    c.style.opacity = clamp(q); c.style.transform = `scale(${.82 + .18 * back(q)})`;
    const d = eio((vo - 28.6) / 1.6); document.getElementById('pv').textContent = Math.round(50 - 2 * d);
    document.getElementById('pv').style.color = d > .99 ? '#2E9E4F' : '#2459C9'; document.getElementById('pm').style.opacity = clamp((vo - 29.6) / .3); }
};

// Example: any other range on the throat — same method (midpoint; poly = midpoint − 2)
S.otherRange = {
  build: sh => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('ถ้าไม้เราระบุช่วงอื่น?')}</div>
    <div class="big an" data-fx="up" data-d=".1" style="top:380px;font-size:66px">ตัวอย่าง: ไม้ระบุ <span style="color:var(--ball)">50–60 lbs</span></div>${svgLayer('or')}
    <div id="oe" class="big" style="top:800px;font-size:76px;text-align:center;opacity:0">(50 + 60) ÷ 2 = <span style="color:var(--ball)">55</span></div>
    <div id="op" class="row" style="top:930px;height:140px;opacity:0"><div class="n" style="background:#F5C65A;font-size:40px">−2</div>
      <div class="c"><h3>ใช้โพลี: 55 − 2 = <span style="color:#2459C9">53 lbs</span></h3><p>Synthetic Gut / มัลติ / เอ็นธรรมชาติ: เริ่มที่ 55</p></div></div>
    <div id="of" style="position:absolute;left:60px;right:60px;top:1100px;border-radius:22px;border:3px solid var(--ball);background:rgba(19,40,74,.55);padding:14px 24px;opacity:0">
      <div class="kanit" style="font-weight:700;font-size:32px">ค่ากลาง = (ต่ำสุด + สูงสุด) ÷ 2</div>
      <div class="kanit" style="font-weight:600;font-size:28px;opacity:.9">โพลี = ค่ากลาง − 2 lbs · ใช้ตัวเลขที่คอไม้ของเราเอง</div></div>`,
  update(sh, l) { const vo = sh.a + l, x0 = 150, x1 = 930, y = 650, m = eio((vo - sh.sum) / 1.6);
    const xa = x0 + (540 - x0) * m, xb = x1 - (x1 - 540) * m;
    let s = `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
    for (let v = 50; v <= 60; v++) { const x = x0 + (v - 50) * (x1 - x0) / 10; s += `<line x1="${x}" y1="${y - (v % 5 ? 18 : 34)}" x2="${x}" y2="${y + (v % 5 ? 18 : 34)}" stroke="#fff" stroke-width="${v % 5 ? 4 : 7}"/>`; }
    s += T('50', x0, y - 60, 64) + T('60', x1, y - 60, 64) + `<g opacity="${clamp((vo - sh.mid) / .4)}">${T('55', 540, y - 60, 84, YEL, 'middle', 800)}</g>`;
    const pq = clamp((vo - sh.poly) / .5), xp = 540 - (2 * (x1 - x0) / 10) * eio(pq);
    if (pq > 0) s += `<circle cx="${xp}" cy="${y}" r="26" fill="#F5C65A" stroke="#13284A" stroke-width="6"/><g opacity="${pq}">${T('53', xp, y + 86, 56, '#F5C65A', 'middle', 800)}</g>`;
    s += `<circle cx="${xa}" cy="${y}" r="30" fill="${YEL}" stroke="#13284A" stroke-width="6"/><circle cx="${xb}" cy="${y}" r="30" fill="${YEL}" stroke="#13284A" stroke-width="6"/>`;
    document.getElementById('or').innerHTML = s;
    const f = (id, t, d = 30) => { const e = document.getElementById(id), x = (vo - t) / .4; e.style.opacity = clamp(x); e.style.transform = `translateY(${(1 - eo(x)) * d}px)`; };
    f('oe', sh.mid); f('op', sh.poly); f('of', sh.poly + 1.0); }
};

function dialValue(vo) {
  if (vo < 52.06) return 50; if (vo < 53.14) return 50 - 2 * eio((vo - 52.06) / 1.08);
  if (vo < 54.24) return 48; if (vo < 54.84) return 48 + 2 * eio((vo - 54.24) / .6);
  if (vo < 57.58) return 50; if (vo < 58.64) return 50 + 2 * eio((vo - 57.58) / 1.06); return 52;
}
S.dial = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('ตัวอย่าง: มัลติ 50 lbs')}</div>${svgLayer('dl')}
    <div id="ra" class="row" style="top:920px;height:150px;opacity:.45"><div class="n" style="background:${YEL};font-size:40px">↓2</div>
      <div class="c"><h3>ลูกตกสั้น · อยากให้ลึกขึ้น</h3><p>50 → 48 lbs</p></div></div>
    <div id="rb" class="row" style="top:1090px;height:150px;opacity:.45"><div class="n" style="background:#F5C65A;font-size:40px">↑2</div>
      <div class="c"><h3>ตีเลยเส้นหลังบ่อย · อยากคุมขึ้น</h3><p>50 → 52 lbs</p></div></div>
    <div class="note" style="top:1255px;font-size:24px">ตัวอย่างทดลองของเพจ · ปรับในช่วงที่ไม้แนะนำ · ไม่ใช่ระยะลูกตกที่วัดได้</div>`,
  update(sh, l) { const vo = sh.a + l, v = dialValue(vo), cx = 540, cy = 700, R = 250, f = x => (x - 40) / 20;
    const arc = (a0, a1, col, w) => { const p = a => [cx + Math.cos(Math.PI + a*Math.PI)*R, cy + Math.sin(Math.PI + a*Math.PI)*R];
      const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
    const a = Math.PI + f(v)*Math.PI;
    let s = arc(0, 1, 'rgba(255,255,255,.18)', 40) + arc(0, f(v), YEL, 40);
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a)*(R-56)}" y2="${cy + Math.sin(a)*(R-56)}" stroke="#fff" stroke-width="14" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="24" fill="#fff"/>`;
    s += `<text x="${cx - R}" y="${cy + 64}" fill="#fff" font-family="Anuphan" font-size="30" text-anchor="middle" opacity=".8">หย่อน</text><text x="${cx + R}" y="${cy + 64}" fill="#fff" font-family="Anuphan" font-size="30" text-anchor="middle" opacity=".8">ตึง</text>`;
    s += T(v.toFixed(0) + ' lbs', cx, cy + 150, 104, YEL, 'middle', 800);
    document.getElementById('dl').innerHTML = s;
    const on = (id, a0, a1) => { const e = document.getElementById(id), act = vo >= a0 && vo < a1; e.style.opacity = act ? 1 : .45; e.style.transform = `scale(${act ? 1.02 : 1})`; e.style.boxShadow = act ? `0 0 0 6px ${YEL}` : 'none'; };
    on('ra', 47.80, 54.24); on('rb', 54.24, 60.14); }
};
S.variables = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:310px;font-size:80px">ทดลองแบบแฟร์ ๆ</div>` +
    [['ไม้เดิม', '🔒'], ['เอ็นรุ่นเดิม', '🔒'], ['ขนาดเดิม', '🔒'], ['ความตึง', '⇄']].map(([t, i], k) =>
      `<div class="row an" data-fx="left" data-d="${.15 + k*.25}" style="top:${470 + k*165}px;height:140px;${k === 3 ? `background:${YEL}` : ''}">
        <div class="n" style="font-size:52px;${k === 3 ? 'background:#13284A;color:#DDF247' : 'background:#e8edf7'}">${i}</div>
        <div class="c"><h3 style="font-size:46px">${t}</h3><p>${k === 3 ? 'เปลี่ยนแค่อย่างเดียว' : 'คงที่'}</p></div></div>`).join('')
};
S.checks3 = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:310px;font-size:84px">ยังไม่ขาด</div>
    <div class="big an" data-fx="up" data-d=".15" style="top:410px;font-size:84px;color:var(--ball)">ต้องเปลี่ยนไหม?</div>` +
    [['1', 'รอยบากที่จุดไขว้', 'มัลติ: ดูเส้นใยรุ่ยด้วย', YEL], ['2', 'เส้นตั้งเลื่อนแล้วค้าง', 'จากที่เคยดีดกลับ', '#F5C65A'], ['3', 'คุมความลึกได้เหมือนเดิม?', 'กับลูกที่ตีประจำ', '#FFFFFF']].map(([n, h, p, c], k) =>
      `<div class="row an" data-fx="left" data-d="${.8 + k*.3}" style="top:${580 + k*175}px;height:150px"><div class="n" style="background:${c};${c === '#FFFFFF' ? 'box-shadow:inset -3px 0 0 #e1e7f2' : ''}">${n}</div>
        <div class="c"><h3>${h}</h3><p>${p}</p></div></div>`).join('')
};
// MG03 part 1: zoom into one crossing of the string bed
S.cross = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('1 · จุดที่เอ็นไขว้กัน')}</div>${svgLayer('cr')}
    <div id="cl" class="lbl" style="left:70px;right:70px;top:1150px;font-size:52px;opacity:0">ดูรอย <span style="color:var(--ball)">“บาก”</span> ตรงจุดไขว้</div>`,
  update(sh, l) { const z = eio((l - .4) / 2.0), sc = 1 + z * 3.2, cx = 540, cy = 760;
    let s = `<clipPath id="cz"><rect x="90" y="370" width="900" height="760" rx="40"/></clipPath><g clip-path="url(#cz)"><g transform="translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})">`;
    for (let j = -7; j <= 7; j++) s += `<line x1="0" y1="${cy + j*60}" x2="1080" y2="${cy + j*60}" stroke="${YEL}" stroke-opacity=".8" stroke-width="10"/>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${cx + i*60}" y1="300" x2="${cx + i*60}" y2="1200" stroke="${YEL}" stroke-width="12"/>`;
    s += `</g></g><rect x="90" y="370" width="900" height="760" rx="40" fill="none" stroke="#fff" stroke-width="12"/>`;
    const h = clamp((l - 2.2) / .4); s += `<circle cx="${cx}" cy="${cy}" r="${120 + 10*Math.sin(l*6)}" fill="none" stroke="${YEL}" stroke-width="10" opacity="${h}"/>`;
    document.getElementById('cr').innerHTML = s; document.getElementById('cl').style.opacity = clamp((l - 2.4) / .4); }
};
// MG03 part 2: side view of a main string — notches where the crosses press, then fraying (multi) as a separate case
S.notch = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('มุมด้านข้าง · เส้นตั้ง')}</div>${svgLayer('nt')}
    <div class="lbl an" data-fx="up" data-d="1.0" style="left:70px;right:70px;top:700px;font-size:44px">รอยบากลึกที่จุดไขว้</div>
    <div id="fl" class="lbl" style="left:70px;right:70px;top:1150px;font-size:40px;opacity:0">มัลติ: <span style="color:var(--ball)">เส้นใยรุ่ยจนเส้นบางลง</span> (แยกจากรอยบาก)</div>
    <div class="note" style="top:1235px;font-size:24px">ภาพจำลอง · ขุยเล็กน้อยยังไม่ต้องรีบตัดสิน</div>`,
  update(sh, l) { const y = 520, d = eio((l - .3) / 1.2); let s = '';
    // main string with notches under each cross
    let top = `M 80 ${y - 34}`; const xs = [230, 430, 630, 830];
    xs.forEach(x => { top += ` L ${x - 46} ${y - 34} L ${x} ${y - 34 + 26*d} L ${x + 46} ${y - 34}`; });
    top += ` L 1000 ${y - 34} L 1000 ${y + 34} L 80 ${y + 34} Z`;
    s += `<path d="${top}" fill="${YEL}"/>`;
    xs.forEach(x => { s += `<circle cx="${x}" cy="${y - 34 - 40 + 26*d}" r="40" fill="#fff" stroke="#13284A" stroke-width="6"/>`; });
    xs.forEach((x, i) => { if (d > .5) s += `<line x1="${x}" y1="${y + 60}" x2="${x}" y2="${y + 12}" stroke="#fff" stroke-width="5" marker-end="url(#ar)" opacity="${clamp((d - .5) * 2)}"/>`; });
    // fraying multifilament (separate example) from vo 63.46
    const f = eio((sh.a + l - 74.34) / 1.4);
    if (f > 0) { s += `<g opacity="${f}"><rect x="80" y="${940}" width="920" height="60" rx="30" fill="#fff"/>`;
      for (let i = 0; i < 26; i++) { const x = 300 + i * 18, a = (i % 2 ? -1 : 1) * (20 + (i * 37 % 50)) * f;
        s += `<path d="M ${x} ${i % 2 ? 940 : 1000} q 10 ${a * .6} ${a * .35} ${a}" stroke="#fff" stroke-width="5" fill="none"/>`; }
      s += `<rect x="290" y="${952}" width="480" height="36" rx="18" fill="#c9d3e6" opacity=".7"/></g>`; }
    document.getElementById('nt').innerHTML = ARROW + s; document.getElementById('fl').style.opacity = clamp((sh.a + l - 74.44) / .4); }
};
// MG03 part 3: two mains pushed equally — fresh one snaps back, tired one stays offset
S.stuck = {
  build: () => base() + `<div class="typechip an" data-fx="left" data-d="0">${chip('2 · เส้นตั้งเลื่อนแล้วค้าง?', '#F5C65A')}</div>${svgLayer('sk')}
    <div class="lbl an" data-fx="up" data-d=".2" style="left:60px;width:460px;top:1080px;font-size:42px">เอ็นที่ยังดี<br><span id="la" style="color:var(--ball);opacity:0">ดีดกลับแนว ✓</span></div>
    <div class="lbl an" data-fx="up" data-d=".2" style="left:560px;width:460px;top:1080px;font-size:42px">เอ็นที่ล้า<br><span id="lb" style="color:#F5C65A;opacity:0">เลื่อนแล้วค้าง</span></div>
    <div class="note" style="top:1250px;font-size:24px">ภาพจำลองเพื่ออธิบาย · ไม่ใช่ผลวัดหรืออายุการใช้งาน</div>`,
  update(sh, l) { const push = eio((l - .4) / 1.0), rel = eio((l - 1.8) / .8);
    const offA = 70 * push * (1 - rel) - (rel > 0 && rel < 1 ? Math.sin(rel * Math.PI) * 10 : 0), offB = 70 * push * (1 - .15 * rel);
    const col = (cx, off, c) => { let s = `<circle cx="${cx}" cy="380" r="16" fill="#fff"/><circle cx="${cx}" cy="1020" r="16" fill="#fff"/>`;
      for (let j = 0; j < 8; j++) s += `<line x1="${cx - 190}" y1="${440 + j*76}" x2="${cx + 190}" y2="${440 + j*76}" stroke="#fff" stroke-opacity=".55" stroke-width="8"/>`;
      s += `<path d="M ${cx} 380 Q ${cx + off*2} 700 ${cx} 1020" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
      if (l > .4 && l < 1.7) s += `<line x1="${cx - 120}" y1="700" x2="${cx - 30}" y2="700" stroke="#fff" stroke-width="8" marker-end="url(#ar)"/>`;
      return s; };
    document.getElementById('sk').innerHTML = ARROW + col(290, offA, YEL) + col(790, offB, '#F5C65A') + `<line x1="540" y1="380" x2="540" y2="1020" stroke="#fff" stroke-opacity=".25" stroke-width="4" stroke-dasharray="12 12"/>`;
    document.getElementById('la').style.opacity = clamp((l - 2.4) / .3); document.getElementById('lb').style.opacity = clamp((l - 2.6) / .3); }
};
S.decay = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:320px;font-size:78px">เอ็นค่อย ๆ</div>${svgLayer('dc')}
    <div class="lbl an" data-fx="up" data-d=".3" style="left:70px;width:440px;top:960px;font-size:44px">เสียความตึง</div>
    <div class="lbl an" data-fx="up" data-d="1.6" style="left:570px;width:440px;top:960px;font-size:44px">เสียดสีกันมากขึ้น</div>`,
  update(sh, l) { const t = 1 - .35 * eio(l / 3.2), f = eio((l - 1.4) / 1.2);
    let s = `<rect x="200" y="500" width="140" height="400" rx="30" fill="rgba(255,255,255,.15)"/><rect x="200" y="${500 + 400*(1 - t)}" width="140" height="${400*t}" rx="30" fill="${YEL}"/>
      <line x1="270" y1="470" x2="270" y2="440" stroke="#fff" stroke-width="6"/>`;
    s += `<g opacity="${f}"><line x1="620" y1="700" x2="960" y2="700" stroke="#fff" stroke-width="16"/><line x1="790" y1="530" x2="790" y2="870" stroke="${YEL}" stroke-width="16"/>`;
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + l * 2; s += `<line x1="${790 + Math.cos(a)*30}" y1="${700 + Math.sin(a)*30}" x2="${790 + Math.cos(a)*(60 + 10*Math.sin(l*9+i))}" y2="${700 + Math.sin(a)*(60 + 10*Math.sin(l*9+i))}" stroke="#F5C65A" stroke-width="6"/>`; }
    s += `</g>`; document.getElementById('dc').innerHTML = s; }
};
S.decide = {
  build: () => base() + `<div class="big an" data-fx="up" data-d="0" style="top:310px;font-size:80px">เมื่อไหร่ควรเปลี่ยน?</div>
    <div class="row an" data-fx="left" data-d=".1" style="top:470px;height:150px"><div class="n" style="background:${YEL}">1</div><div class="c"><h3>เอ็นสึกมาก</h3><p>รอยบากลึก · เส้นใยรุ่ยจนบาง</p></div></div>
    <div class="big an" data-fx="pop" data-d=".6" style="top:640px;font-size:56px;text-align:center">หรือ</div>
    <div class="row an" data-fx="left" data-d="1.0" style="top:730px;height:150px"><div class="n" style="background:#F5C65A">2</div><div class="c"><h3>ฟีลเปลี่ยนต่อเนื่อง</h3><p>จนคุมลูกยาก</p></div></div>
    <div class="an" data-fx="pop" data-d="3.3" style="position:absolute;left:0;right:0;top:930px;text-align:center">${chip('→ ถึงเวลาลองเปลี่ยนเอ็น', '#2E9E4F', '#fff', 'font-size:44px')}</div>
    ${note('ไม่ตัดสินจากเอ็นค้างครั้งเดียว', 1060, 3.6, 32)}`
};
S.notebook = {
  build: () => base() + `<div id="nb" class="card" style="left:70px;top:320px;width:940px;height:760px;padding:44px 52px;color:${NAVY};display:block">
      <div class="kanit" style="font-weight:800;font-size:50px">บันทึกเอ็นของฉัน 📝</div>
      <div class="kanit" style="font-weight:500;font-size:28px;opacity:.6;margin-top:4px">ตัวอย่าง: มัลติ · 1.25 mm</div>
      ${[['📷 ถ่ายรูปซองเอ็น', 1.14], ['ปอนด์: 50 lbs', 2.26], ['วันที่ขึ้น: ___ / ___ / ___', 3.02], ['ตีไปแล้ว: ____ ชั่วโมง', 3.82]].map(([t, d], i) =>
        `<div class="an" data-fx="left" data-d="${d}" style="display:flex;align-items:center;gap:20px;margin-top:${i ? 22 : 36}px;font-family:Kanit;font-weight:700;font-size:44px">
          <span style="width:58px;height:58px;border-radius:14px;background:var(--ball);display:inline-flex;align-items:center;justify-content:center;font-size:38px">✓</span>${t}</div>`).join('')}
      <div class="an" data-fx="up" data-d="5.0" style="margin-top:34px;border-top:3px dashed #c9d3e6;padding-top:22px;font-family:Anuphan;font-weight:600;font-size:34px">จะรู้ว่าเอ็น 1 ชุดอยู่กับเราได้นานแค่ไหน</div></div>`,
  update(sh, l) { const nb = document.getElementById('nb'), p = l / .45; nb.style.opacity = clamp(p * 1.6); nb.style.transform = `scale(${0.82 + 0.18 * back(p)})`; }
};
// finale summary — same layout as EP.1/EP.2 summary (title, SAVE chip, numbered rows, yellow box → CTA box)
S.summary = {
  build(sh) {
    const R = [['1', YEL, 'เริ่มที่ค่ากลางของช่วง', 'โพลี: ลองต่ำกว่าค่ากลาง 2 lbs'],
               ['2', '#F5C65A', 'ปรับทีละ 2 lbs', 'ลูกตกสั้น → ลด · เลยเส้นหลัง → เพิ่ม'],
               ['3', '#FFFFFF', 'ยังไม่ขาด ก็เช็ก 3 จุด', 'รอยบาก · เส้นตั้งค้าง · คุมความลึก'],
               ['4', '#2E9E4F', 'จดบันทึกทุกครั้งที่ขึ้นเอ็น', 'ซอง · ปอนด์ · วันที่ · ชั่วโมงที่ตี']];
    let h = base() + `<div class="big an" data-fx="up" data-d="0" style="top:280px;font-size:72px">ขึ้นเอ็นครั้งหน้า</div>
      <div class="an" data-fx="up" data-d=".1" style="position:absolute;left:60px;top:378px">${chip('🔖 SAVE ไว้ดูที่ร้านขึ้นเอ็น', YEL, NAVY, 'font-size:30px')}</div>
      <div id="tz" style="position:absolute;right:60px;top:378px;opacity:0">${chip('✓ ครบ 3 ตอน · จบซีรีส์', 'rgba(255,255,255,.14)', '#fff', 'font-size:30px;border:3px solid #fff')}</div>`;
    R.forEach(([n, c, t, p], i) => { h += `<div class="row an" data-fx="left" data-d="${.2 + i*.15}" style="top:${450 + i*160}px;height:146px">
      <div class="n" style="background:${c};color:${c === '#2E9E4F' ? '#fff' : NAVY}">${n}</div><div class="c"><h3>${t}</h3><p>${p}</p></div></div>`; });
    h += `<div id="ser" class="row" style="top:1094px;height:64px;grid-template-columns:150px 1fr;background:#F0AAF0;opacity:0">
        <div class="n" style="font-size:28px;background:#13284A;color:#F0AAF0">SERIES</div>
        <div class="c" style="padding:0 22px"><p style="font-family:Kanit;font-weight:600;font-size:27px">EP.1 ประเภท · EP.2 รูปทรง & ขนาด · EP.3 ความตึง & เวลาเปลี่ยน</p></div></div>
      <div id="lst" style="position:absolute;left:60px;right:60px;top:1180px;height:140px;border-radius:26px;background:var(--ball);color:var(--navy);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:46px">💬 ใช้เอ็นอะไร กี่ปอนด์?</div><div class="kanit" style="font-weight:600;font-size:34px">เล่าให้ฟังในคอมเมนต์ได้เลยค่ะ 👇</div></div>
      <div id="cta" style="position:absolute;left:60px;right:60px;top:1180px;height:140px;border-radius:26px;background:var(--navy);border:3px solid var(--ball);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">
        <div class="kanit" style="font-weight:800;font-size:42px;letter-spacing:4px;color:var(--ball)">LIKE · SHARE · FOLLOW</div>
        <div class="kanit" style="font-weight:600;font-size:32px">TikTok @lifeat15_love &nbsp;·&nbsp; FB · IG @lifeat15love</div></div>`;
    return h;
  },
  update(sh, l) { const vo = sh.a + l, up = (id, a, d = 30) => { const e = document.getElementById(id); e.style.opacity = clamp(a); e.style.transform = `translateY(${(1 - eo(a)) * d}px)`; return e; };
    const f = (vo - sh.finale) / .45; up('tz', f); up('ser', f);
    const x = (vo - sh.cta) / .45; up('cta', x, 40);
    const L = up('lst', (vo - sh.list) / .4, 40); L.style.opacity = clamp((vo - sh.list) / .4) * (1 - clamp(x * 1.5)); }
};
