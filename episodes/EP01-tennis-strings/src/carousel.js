// IG carousel (1080x1350) for EP.1 — loaded into index.html so it reuses TYPES, PRODUCTS,
// courtSVG(), defs(), xsection() and card(). carousel.py calls showSlide(i) and screenshots.
(function () {
  const W = 1080, H = 1350, N = 10;
  const css = `
    html, body { width:${W}px !important; height:${H}px !important; background:#13284A !important; }
    #sub { display:none !important; }
    .slide { position:absolute; inset:0; overflow:hidden; }
    .slide .bg { position:absolute; inset:0; }
    .top { position:absolute; left:70px; right:70px; top:56px; display:flex; justify-content:space-between; align-items:center;
      font-family:Kanit; font-weight:600; font-size:26px; letter-spacing:3px; }
    .top .b { display:flex; align-items:center; gap:12px; } .top .dot { width:20px; height:20px; border-radius:50%; background:#DDF247; }
    .topline { position:absolute; left:70px; right:70px; top:104px; height:3px; background:rgba(255,255,255,.25); }
    .topline i { display:block; height:100%; background:#DDF247; }
    .foot { position:absolute; left:70px; right:70px; bottom:44px; display:flex; justify-content:space-between; align-items:center;
      font-family:Kanit; font-weight:600; font-size:26px; opacity:.85; }
    .h { position:absolute; left:70px; right:70px; font-family:Kanit; font-weight:800; line-height:1.06; text-shadow:0 6px 24px rgba(0,0,0,.35); }
    .box { position:absolute; left:70px; right:70px; border-radius:26px; background:rgba(255,255,255,.96); color:#13284A; padding:20px 30px; }
    .box .k { font-family:Kanit; font-weight:700; font-size:30px; } .box .v { font-family:Anuphan; font-weight:600; font-size:34px; line-height:1.3; }
    .pts { position:absolute; left:70px; right:70px; display:flex; flex-wrap:wrap; gap:14px; }
    .pts span { font-family:Kanit; font-weight:600; font-size:30px; padding:6px 22px 8px; border-radius:999px; background:rgba(255,255,255,.14); }
    .lbl { position:absolute; left:70px; font-family:Kanit; font-weight:600; font-size:28px; opacity:.85; }
    .row { left:60px; right:60px; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const frame = (i, body, foot = 'ปัดดูต่อ →') => `<div class="slide"><div class="bg"></div>${courtSVG()}
    <div class="top"><div class="b"><span class="dot"></span>LIFE AT 15–LOVE</div><div style="opacity:.85">TENNIS STRINGS 101 · EP.1/3</div></div>
    <div class="topline"><i style="width:${(i + 1) / N * 100}%"></i></div>${body}
    <div class="foot"><span>${i + 1}/${N}</span><span>${foot}</span></div></div>`;
  const grid = (ids, top, bottom, cols, hi = []) => {
    const gap = 16, rows = Math.ceil(ids.length / cols), cw = (W - 140 - gap * (cols - 1)) / cols;
    const ch = Math.min(320, (bottom - top - gap * (rows - 1)) / rows);
    const sz = cols >= 4 ? { b: 16, m: 23 } : { b: 19, m: 27 };
    return ids.map((id, i) => card(P[id], 70 + (i % cols) * (cw + gap), top + Math.floor(i / cols) * (ch + gap), cw, ch, hi.includes(id), 0, sz)).join('');
  };
  const xs = (t, cx, cy, R) => `<svg style="position:absolute;inset:0" viewBox="0 0 ${W} ${H}">${defs()}${xsection(t, 5, cx, cy, R, TYPES[t].color)}</svg>`;
  const typeHead = (t) => { const T = TYPES[t];
    return `<div class="h" style="top:132px;font-size:120px;color:${T.color};line-height:1">${T.num}</div>
      <div class="h" style="top:255px;font-size:${T.en.length > 12 ? 72 : 80}px">${T.en}</div>
      <div class="lbl" style="top:345px;font-size:32px;font-weight:500">${T.th}</div>`; };
  const suitBox = (t, top) => { const T = TYPES[t];
    return `<div class="box" style="top:${top}px"><span class="k" style="background:${T.color};color:${T.ink};padding:2px 16px 4px;border-radius:10px;${T.color === '#FFFFFF' ? 'border:2px solid #13284A;' : ''}">เหมาะกับ</span>
      <div class="v" style="margin-top:8px">${T.suit}</div></div>`; };
  const pts = (t, top, extra = []) => `<div class="pts" style="top:${top}px">${[...TYPES[t].points, ...extra].map(p => `<span style="border:3px solid ${TYPES[t].color}">${p}</span>`).join('')}</div>`;
  const byType = t => PRODUCTS.filter(p => p.type === t).map(p => p.id);

  const racket = (cx, cy, rx, ry) => {
    let s = `<path d="M ${cx-50} ${cy+ry-8} L ${cx-20} ${cy+ry+110} L ${cx-20} ${cy+ry+180} M ${cx+50} ${cy+ry-8} L ${cx+20} ${cy+ry+110} L ${cx+20} ${cy+ry+180}" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="20"/>
      <clipPath id="hc"><ellipse cx="${cx}" cy="${cy}" rx="${rx-10}" ry="${ry-10}"/></clipPath><g clip-path="url(#hc)">`;
    for (let i = -7; i <= 7; i++) s += `<line x1="${cx+i*24}" y1="${cy-ry}" x2="${cx+i*24}" y2="${cy+ry}" stroke="#F5C65A" stroke-width="7"/>`;
    for (let j = -9; j <= 9; j++) s += `<line x1="${cx-rx}" y1="${cy+j*25}" x2="${cx+rx}" y2="${cy+j*25}" stroke="#DDF247" stroke-width="6"/>`;
    return s + '</g>';
  };

  const SL = [
    // 1 cover
    i => frame(i, `<div class="lbl" style="top:150px;color:#DDF247;font-size:32px;opacity:1">TENNIS STRINGS 101 | รู้เรื่องเอ็นเทนนิสใน 6 นาที</div>
      <div class="h" style="top:200px;font-size:132px">เอ็นเทนนิส</div>
      <div class="h" style="top:335px;font-size:132px">4 ประเภท</div>
      <div class="h" style="top:485px;font-size:112px;color:#DDF247">เลือกแบบไหนดี?</div>
      ${['00','08','14','21'].map((id, k) => { const T = TYPES[k]; const cw = (W - 140 - 3*16) / 4;
        return `<div class="card" style="left:${70 + k*(cw+16)}px;top:700px;width:${cw}px;height:420px"><div class="img"><img src="${P[id].img}"></div>
          <div style="background:${T.color};color:${T.ink};font-family:Kanit;font-weight:600;font-size:24px;text-align:center;padding:8px 4px 10px;${T.color==='#FFFFFF'?'border-top:2px solid #e3e8f2':''}">${T.en}</div></div>`; }).join('')}
      <div class="lbl" style="top:1160px;font-size:32px;opacity:1">มือใหม่ · สายนุ่ม · สายสปิน <span style="color:#DDF247">เซฟไว้ก่อนเปลี่ยนเอ็น 🔖</span></div>`),
    // 2 hook + overview
    i => frame(i, `<div class="h" style="top:150px;font-size:76px">ไม้รุ่นเดียวกับเพื่อน</div>
      <div class="h" style="top:240px;font-size:76px">แต่ทำไมฟีลต่างกัน?</div>
      <div class="h" style="top:350px;font-size:96px;color:#DDF247">ลองดูที่ “เอ็น”</div>
      ${TYPES.slice(0, 4).map((T, k) => `<div class="row" style="top:${520 + k*150}px;height:132px">
        <div class="n" style="background:${T.color};color:${T.ink}">${T.num}</div>
        <div class="c"><h3>${T.en}</h3><p>เหมาะกับ: ${T.suit}</p></div></div>`).join('')}
      <div class="lbl" style="top:1130px;font-size:30px">+ Hybrid ไม่ใช่เอ็นอีกประเภท แต่เป็น “วิธีขึ้นเอ็น”</div>`),
    // 3 synthetic gut
    i => frame(i, typeHead(0) + xs(0, 840, 248, 125) +
      `<div class="lbl" style="top:386px;left:560px;width:450px;text-align:right;font-size:24px">แกนไนลอน + เส้นใยเล็กพันรอบ</div>` +
      suitBox(0, 436) + pts(0, 575) + `<div class="lbl" style="top:640px">ตัวอย่างรุ่น</div>` + grid(byType(0), 685, 1262, 3, ['00'])),
    // 4 multifilament
    i => frame(i, typeHead(1) + xs(1, 840, 248, 128) +
      `<div class="lbl" style="top:386px;left:560px;width:450px;text-align:right;font-size:24px">เส้นใยเล็ก หลายร้อย–หลายพันเส้น</div>` +
      suitBox(1, 436) + pts(1, 575, ['⚠ ตีหนักอาจแตกฝอย ขาดเร็ว']) + `<div class="lbl" style="top:640px">ตัวอย่างรุ่น</div>` + grid(byType(1), 685, 1262, 4, ['06','08'])),
    // 5 natural gut
    i => frame(i, typeHead(2) + xs(2, 800, 250, 105) +
      `<div class="lbl" style="top:345px;left:560px;width:450px;text-align:right;font-size:24px">เยื่อหุ้มลำไส้วัว บิดเกลียว</div>` +
      suitBox(2, 436) + pts(2, 575) + `<div class="lbl" style="top:640px">ตัวอย่างรุ่น</div>` + grid(byType(2), 685, 1262, 3, ['14'])),
    // 6 polyester (1/2)
    i => frame(i, typeHead(3) + xs(3, 830, 240, 135) +
      `<div class="lbl" style="top:386px;left:640px;width:380px;display:flex;justify-content:space-between;font-size:24px"><span>หน้าตัดกลม</span><span>หน้าตัดเหลี่ยม</span></div>` +
      suitBox(3, 436) + pts(3, 575) + `<div class="lbl" style="top:640px">ตัวอย่างรุ่น (1/2)</div>` + grid(['19','23','20','21','22','24'], 685, 1262, 3, ['19','23'])),
    // 7 polyester (2/2) + caution
    i => frame(i, `<span class="chip" style="position:absolute;left:70px;top:140px;background:#DDF247;color:#13284A">04 · Polyester (ต่อ)</span>
      <div class="h" style="top:230px;font-size:84px">ทนขาด <span style="color:#DDF247">≠</span> คงความตึง</div>
      <div class="box" style="top:345px"><div class="v">โดยทั่วไปกระด้างกว่ามัลติ และถึงเอ็นยังไม่ขาด <b>ความตึงก็ลดลงได้</b> ค่ะ</div></div>
      <div class="lbl" style="top:520px">ตัวอย่างรุ่น (2/2)</div>` + grid(['25','26','27','28','29','30'], 570, 1250, 3)),
    // 8 hybrid
    i => frame(i, `<div class="h" style="top:140px;font-size:120px;color:#F0AAF0">HYBRID</div>
      <div class="h" style="top:275px;font-size:64px">ไม่ใช่เอ็นอีกประเภท <span style="color:#DDF247">= วิธีขึ้นเอ็น</span></div>
      <svg style="position:absolute;inset:0" viewBox="0 0 ${W} ${H}">${racket(250, 560, 150, 195)}</svg>
      <div style="position:absolute;left:500px;top:420px;width:510px">
        <span class="chip" style="background:#F5C65A;color:#13284A;font-size:28px">เส้นตั้ง · Mains</span>
        <div class="kanit" style="font-weight:700;font-size:44px;color:#F5C65A;margin:8px 0 26px">Natural Gut</div>
        <span class="chip" style="background:#DDF247;color:#13284A;font-size:28px">เส้นนอน · Crosses</span>
        <div class="kanit" style="font-weight:700;font-size:44px;color:#DDF247;margin:8px 0 26px">Polyester</div>
        <div style="font-family:Anuphan;font-weight:600;font-size:32px;line-height:1.35">ผสมเอ็น 2 แบบในไม้เดียว เพื่อปรับความนุ่มและการคุมลูกให้เข้ากับเรา</div></div>
      <div class="lbl" style="top:975px">ตัวอย่างชุด Hybrid สำเร็จ</div>` +
      card(P['31'], 70, 1020, 460, 245, false, 0, { b: 19, m: 27 }) + card(P['32'], 550, 1020, 460, 245, false, 0, { b: 19, m: 27 })),
    // 9 summary
    i => frame(i, `<div class="h" style="top:140px;font-size:76px">เลือกเอ็นให้เข้ามือ</div>
      <span class="chip" style="position:absolute;left:70px;top:240px;background:#DDF247;color:#13284A;font-size:28px">🔖 SAVE ไว้ดูตอนเปลี่ยนเอ็น</span>
      ${[[0,'เพิ่งเริ่มเล่น ยังหาฟีลไม่เจอ','รอบด้าน · ราคาสบายกระเป๋า'],[1,'สวิงเบา อยากได้แรงส่ง','นุ่ม · ช่วยส่งแรง · ตีหนักอาจขาดเร็ว'],
         [2,'ชอบสัมผัสนุ่ม มีงบเพิ่ม','ยืดหยุ่น · ตีสบาย · รักษาความตึงดี'],[3,'สวิงเร็ว ลูกชอบเลยเส้นหลัง','คุมลูก · สปิน · ทนขาด · กระด้างกว่า']]
        .map(([t, s, p], k) => { const T = TYPES[t]; return `<div class="row" style="top:${320 + k*170}px;height:154px">
          <div class="n" style="background:${T.color};color:${T.ink}">${T.num}</div>
          <div class="c"><h3>${T.en} <span style="font-family:Anuphan;font-weight:600;font-size:28px;opacity:.6">${T.th}</span></h3><p>เหมาะกับ: ${s}</p><p class="s">${p}</p></div></div>`; }).join('')}
      <div class="row" style="top:1000px;height:100px;background:rgba(240,170,240,.96)"><div class="n" style="font-size:30px">HYBRID</div>
        <div class="c"><p>ผสม 2 แบบ เส้นตั้ง × เส้นนอน เพื่อปรับความนุ่มและการคุมลูก</p></div></div>
      <div class="lbl" style="top:1135px;font-size:30px;opacity:1">📌 ลิสต์เอ็นทุกรุ่นในโพสต์นี้ อยู่ในคอมเมนต์แล้วค่ะ</div>`),
    // 10 CTA
    i => frame(i, `<div class="h" style="top:170px;font-size:92px">ลิสต์เอ็นทุกรุ่น</div>
      <div class="h" style="top:280px;font-size:92px;color:#DDF247">อยู่ในคอมเมนต์ 📌</div>
      <div class="box" style="top:450px"><div class="k">ใช้เอ็นรุ่นไหน ขึ้นกี่ปอนด์กันอยู่คะ</div><div class="v" style="font-weight:500">เล่าให้ฟังในคอมเมนต์หน่อยนะคะ 👇</div></div>
      <div class="lbl" style="top:640px;font-size:32px;opacity:1;color:#DDF247">ตอนต่อไปใน Tennis Strings 101</div>
      <div class="row" style="top:700px;height:120px"><div class="n" style="background:#F5C65A;font-size:34px">EP.2</div><div class="c"><h3>เลือกรูปทรงและขนาด</h3></div></div>
      <div class="row" style="top:840px;height:120px"><div class="n" style="background:#2E9E4F;color:#fff;font-size:34px">EP.3</div><div class="c"><h3>เลือกความตึงและเวลาเปลี่ยน</h3></div></div>
      <div style="position:absolute;left:70px;right:70px;top:1020px;height:170px;border-radius:26px;background:#13284A;border:3px solid #DDF247;
        display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div class="kanit" style="font-weight:800;font-size:44px;letter-spacing:4px;color:#DDF247">LIKE · SAVE · FOLLOW</div>
        <div class="kanit" style="font-weight:600;font-size:32px">TikTok @lifeat15_love · FB · IG @lifeat15love</div></div>`, 'เซฟเก็บไว้ได้เลย 🔖'),
  ];
  window.CAROUSEL_N = N;
  window.showSlide = i => { document.body.innerHTML = SL[i](i); return Promise.all([...document.images].map(im => im.decode().catch(() => null))); };
})();
