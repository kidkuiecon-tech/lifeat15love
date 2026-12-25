const f2=(s,x,y,sz,c)=>an(s,x,y,sz,{c,w:600});
// ---------- 1 HOOK
function s1(){bg(1);
  const o=out(C.h3-.05,.35);
  A(o,()=>{const z=mix(1.12,1,eo(T/1.6)),k=on(C.h2-.1,.5);
    // three genuine "Soft" packs
    const w=Math.sin(T*1.3)*.012;
    const h=425,Q=[['P01',193,960,-.05,.52,.69],['P07',887,960,.05,.79,.25],['P02',540,925,0,.83,.53]];
    Q.forEach(([n,x,y,r],i)=>pack(n,x,y+Math.sin(T*1.8+i*2)*6,i===2?h+20:h-(i?25:0),r+w*.5,1,z));
    tx('SOFT',540,470,212,{w:800,c:CR,ls:4});tx('เหมือนกัน',540,612,112,{w:800,c:CR});
    // lens ring visits the word SOFT on each pack
    const V=[Q[2],Q[0],Q[1]].map(([n,x,y,r,fx,fy])=>{const H=n==='P02'?h+20:n==='P07'?h-25:h,W_=H*PK[n].w/PK[n].h;return[x+(fx-.5)*W_,y+(fy-.5)*H,n==='P02'?58:50]});
    const i=cl(Math.floor((T-.5)/.68),0,2),u=eio((T-.5-i*.68)/.28),p0=V[Math.max(0,i-1)],p1=V[i];
    A(E(.3,.25)*(1-k),()=>ci(mix(p0[0],p1[0],u),mix(p0[1],p1[1],u),mix(p0[2],p1[2],u)+Math.sin(T*7)*3,null,CB,10));
    A(E(C.h2,.3),()=>{at(540,1290,B(C.h2,.5),-.02,()=>{rr(-440,-82,880,150,28,LM);tx('ฟีลต่างกัน?',0,34,112,{w:800,c:F})})})});
  // wall of packs
  const wo=out(C.h5-.1,.35);
  A(E(C.h3,.25)*wo,()=>{const L=['P05','P02','P06','P01','P04','P07','P11','P08','P03'];
    const hi=T>C.h4+1.45?'P07':T>C.h4+.72?'P01':T>C.h4+.1?'P02':null;
    L.forEach((k,i)=>{const x=205+(i%3)*335,y=470+Math.floor(i/3)*345,p=B(C.h3+i*.07,.5),h=k===hi;pack(k,x,y+Math.sin(T*1.6+i)*5,h?348:300,Math.sin(i*2.1)*.045*(h?0:1),(hi&&!h?.38:1)*cl(p),mix(.6,1,p));if(h){const z=PK[k],W_=348*z.w/z.h;rr(x-W_/2-14,y-188,W_+28,376,26,null,LM,9)}})});
  // title card
  A(E(C.h5,.35),()=>{const q=C.h5;at(540,1480,1,0,()=>{});g.save();g.beginPath();g.rect(0,260,1080,1110);g.clip();racquet(540,1190,1.5,{m:E(q,1.3),c:E(q+.5,1.4),fr:'#13284A',bed:'rgba(15,30,60,.5)',mc:'rgba(221,242,71,.5)',cc:'rgba(255,255,255,.32)'});g.restore();
    const p=E(q+.15,.4);A(p,()=>chip('TENNIS STRINGS 101 · SPECIAL 03',540,390,32,LM,F));
    up('THE STRING',540,640,150,q+.25,{w:800,c:CR,ls:2});up('DECODER',540,790,172,q+.4,{w:800,c:LM,ls:4});
    A(E(q+1.1,.4),()=>{rr(130,872,820,196,28,'rgba(19,40,74,.9)');tx('อ่านซองเอ็นให้เป็น',540,953,62,{c:CR,w:700});tx('ก่อนขึ้นเอ็นครั้งต่อไป',540,1035,54,{c:CR,w:500})})})}
// ---------- 2 POLY
function court(x,y,w,p,col,ov){ // side view: trajectory
  ln(x,y,x+w,y,F,8);ln(x+w*.5,y,x+w*.5,y-92,F,8);an('เน็ต',x+w*.5,y+46,30,{c:MU});ln(x+w*.93,y-16,x+w*.93,y+16,CB,8);an('เส้นหลัง',x+w*.93,y+46,30,{c:CB});
  const P=u=>[x+w*(.04+u*.84),y-20-(4*u*(1-u))*250-(1-u)*70*(1-u)];g.beginPath();for(let i=0;i<=60*p;i++){const q=P(i/60);g.lineTo(q[0],q[1])}g.strokeStyle=col;g.lineWidth=9;g.setLineDash([4,20]);g.lineCap='round';g.stroke();g.setLineDash([]);const q=P(p);ball(q[0],q[1],24,p*14)}
function s2(){bg(0);
  A(out(C.p3-.05,.3),()=>{const q=C.p1-.1;up('POLYESTER',540,420,132,q,{w:800,ls:2});up('หรือเรียกสั้น ๆ ว่า Poly',540,492,46,q+.15,{w:500,c:LM});
    // monofilament drawn as one solid strand + cross section
    A(out(C.p2,.3),()=>{const p=E(q+.3,.9);const L=mix(-100,1180,p);ln(-100,820,L,820,'#c6dc33',96);ln(-100,798,L,798,'#eef9a0',20);A(E(q+.9,.4),()=>{at(540,820,B(q+.9,.5),0,()=>{ci(0,0,208,'#1F4FB4');mono(0,0,178)})});A(E(q+1.3,.4),()=>{tx('เส้นเดี่ยว',540,1140,64);tx('Monofilament',540,1204,42,{c:M2,w:500})})});
    A(E(C.p2,.35),()=>{rr(80,580,920,730,34,W,F,3);A(1,()=>{an('ความเร็วสวิง',140,664,38,{al:'left',c:MU});const p=eio((T-C.p2-.3)/1);rr(140,690,800,34,17,'#dfe6f5');rr(140,690,Math.max(34,800*mix(.2,.93,p)),34,17,GR);tx(p>.6?'เร็ว':'',940,664,42,{al:'right',c:GR})});
      const u=eio((T-C.p2-.7)/1.5);court(140,1080,800,Math.max(.01,u),GR);A(E(C.p2+2,.3),()=>chip('คุมลูกง่าย',540,1212,46,F,CR))})});
  // characters
  A(E(C.p3,.3)*out(C.p4-.1,.3),()=>{up('Poly เหมือนกัน',540,420,92,C.p3,{w:800});up('แต่คนละบุคลิก',540,520,92,C.p3+.5,{w:800,c:LM});pack('P05',285,930,510,-.04,1,mix(.7,1,B(C.p3+.1)));pack('P01',795,930,510,.04,1,mix(.7,1,B(C.p3+.3)));cred(['P05','P01'],540,1318)});
  A(E(C.p4,.35)*out(C.p5-.05,.3),()=>{const q=C.p4;tx('Luxilon',540,362,46,{w:500,c:M2});tx('ALU Power',540,452,96,{w:800});pack('P05',540,790,mix(560,600,on(q,5)),mix(-.12,0,eo((T-q)/.7)));cred('P05',540,1146);
    const p=eio((T-q-1.5)/1.3);rr(110,1172,860,150,30,F);an('แรงสวิง',160,1230,34,{al:'left',c:CR});rr(160,1256,560,30,15,'rgba(255,255,255,.2)');rr(160,1256,Math.max(30,560*p),30,15,LM);A(E(q+2.7,.3),()=>{tx('บุคลิกชัด!',845,1262,46,{c:LM})})});
  A(E(C.p5,.35),()=>{const q=C.p5;tx('Luxilon',540,362,46,{w:500,c:M2});tx('4G Soft',540,452,96,{w:800});
    const m=eio((T-C.p6+.2)/.6);pack('P01',540,mix(790,705,m),mix(600,430,m),mix(.1,0,eo((T-q)/.6)));A(1-m,()=>cred('P01',540,1146));A(m,()=>cred('P01',540,952));
    A(1-m,()=>{const p=E(q+.7,.5);A(p,()=>{rr(110,1172,860,150,30,F);const vb=Math.exp(-3*(T-q-.9))*16*Math.sin(T*48);ci(185,1247,16,LM);ci(895,1247,16,LM);g.beginPath();g.moveTo(185,1285);g.quadraticCurveTo(540,1285+cl(T-q-.9,0,1)*vb*2,895,1285);g.strokeStyle=LM;g.lineWidth=6;g.stroke();tx('เน้นรักษาความตึง',540,1258,52,{c:CR})})});
    A(m,()=>{rr(80,985,920,340,34,W,F,3);an('ฟีลเมื่อเทียบกัน',540,1042,34,{c:MU});const gq=g.createLinearGradient(150,0,930,0);gq.addColorStop(0,F);gq.addColorStop(1,'#DDF247');rr(150,1140,780,26,13,gq);tx('แน่น',150,1218,40,{al:'left',c:F});tx('นุ่ม',930,1218,40,{al:'right',c:GR});
      const x0=250,x1=mix(250,425,eio((T-C.p6-.35)/.8));ci(x0,1153,24,CR,F,8);tx('4G',x0,1112,38,{c:F});ci(x1,1153,26,LM,F,8);A(E(C.p6+.7,.4),()=>tx('4G Soft',x1+18,1112,42,{c:GR,w:800}));
      A(E(C.p7+.3,.35),()=>{rr(170,1076,345,112,24,null,HN,8);chip('ยังค่อนข้างแน่น',342,1262,38,HN,F)});an('ภาพเชิงแนวคิด ไม่ใช่ผลวัด',930,1300,25,{al:'right',c:MU,w:500})})})}
// ---------- 3 SOFT
function s3(){bg(1,1);
  A(out(C.s5-.05,.3),()=>{up('มีคำว่า Soft',540,410,92,C.s1-.15,{w:800,c:CR});A(E(C.s4+.9,.3),()=>{tx('แต่ยังเป็น Poly',540,515,92,{w:800,c:LM})});
    const L=[['P02',220,C.s1-.1,'Hyper-G Soft','Solinco'],['P03',540,C.s2,'Tour Bite Soft','Solinco'],['P07',860,C.s3,'Razor Soft','Tecnifibre']];
    L.forEach(([k,x,q,n,b],i)=>{const p=B(q,.5),act=T>=q&&(i===2?T<C.s4:T<L[i+1][2]);A(E(q,.25),()=>{pack(k,x,800+(1-p)*140-(act?16:0),act?368:344,(1-p)*.2);tx(b,x,1056,30,{c:'rgba(255,255,255,.75)',w:500});tx(n,x,1102,39,{c:CR,max:300});
      const s=B(C.s4+1+i*.13,.4);if(T>C.s4+1+i*.13)at(x,1205,s,0,()=>{mono(-70,0,38);tx('POLY',42,16,46,{c:LM,w:800})})})});A(E(C.s3,.4),()=>cred(['P02','P03','P07'],540,1322,'rgba(255,255,255,.75)'))});
  A(E(C.s5,.35)*out(C.s7-.05,.3),()=>{const m=eio((T-C.s6+.15)/.55);
    tx('SOFT',540,460,mix(170,120,m),{w:800,c:CR,ls:4});
    A(1-m,()=>{tx('นุ่มลง เมื่อเทียบในกลุ่ม Poly',540,560,54,{c:LM,w:600});rr(110,650,860,560,36,'rgba(255,255,255,.08)','rgba(221,242,71,.7)',5);chip('กลุ่ม Poly',540,650,42,LM,F);
      [[300,'Poly ทั่วไป'],[780,'Soft Poly']].forEach(([x,n],i)=>{const q=C.s5+.35+i*.45,sq=i?Math.sin(cl((T-q-.3)/1.8)*Math.PI*3)*.09*Math.exp(-(T-q)*.5):0;A(E(q,.3),()=>{g.save();g.translate(x,900);g.scale(B(q)*(1+sq),B(q)*(1-sq));i?mono(0,0,140):mono(0,0,140,'#a9bbe4','#8aa0d3');g.restore();tx(n,x,1130,48,{c:CR})})});A(E(C.s5+1,.4),()=>arrow(470,900,610,900,LM,12))});
    A(m,()=>{tx('ไม่ได้แปลว่านุ่มเท่า Multi',540,548,54,{c:LM,w:600});[[290,'SOFT POLY','เส้นเดี่ยว'],[790,'MULTIFILAMENT','เส้นใยจำนวนมาก']].forEach(([x,n,d],i)=>{rr(x-215,590,430,690,34,i?W:'#13284A',i?null:LG,4);if(i)fibres(x,835,165,cl((T-C.s6-.1)/1.3));else mono(x,835,165);tx(n,x,1112,i?46:50,{c:i?F:CR,w:800,max:390});an(d,x,1180,38,{c:i?MU:CR})});at(540,835,B(C.s6+.45,.45),0,()=>{ci(0,0,64,HN);ln(-28,-14,28,-14,F,11);ln(-28,14,28,14,F,11);ln(17,-37,-17,37,F,11)});an('ภาพจำลองโครงสร้าง ไม่ตามสัดส่วนจริง',540,1334,26,{c:'rgba(255,255,255,.7)',w:500})});
    A(m,()=>{});});
  A(E(C.s7,.35),()=>{up('Soft ด้วยกันเอง',540,410,88,C.s7,{w:800,c:CR});up('ก็ยังต่างกัน',540,510,88,C.s7+.35,{w:800,c:LM});
    [['P02',290,'Hyper-G Soft',290],['P03',790,'Tour Bite Soft',150]].forEach(([k,x,n,h],i)=>{const cy=0;pack(k,x,995,385,0,1,mix(.8,1,B(C.s7+.1+i*.12)));tx(n,x,1306,40,{c:CR,max:420});
      if(T>C.s8+.2){const u=(T-C.s8-.2)*(i?1.75:1.25),v=u%1,y=790-4*v*(1-v)*(i?90:180);ball(x,y-34,34,u*3);if(!i)A(E(C.s8+1.0,.3),()=>chip('เด้ง · ส่งแรงกว่า',x,1230,36,LM,F))}});
    A(E(C.s8+.5,.4),()=>an('อ้างอิง: คะแนน Power จากทีมทดสอบ Tennis Warehouse และความเห็นช่างขึ้นเอ็น',540,1352,25,{c:'rgba(255,255,255,.78)',w:500}))})}
// ---------- 4 SPIN
function s4(){bg(0,2);
  A(out(C.n2-.05,.3),()=>{const u=T-C.n1;ball(540,880,mix(120,225,B(C.n1-.2,.6)),u*7);for(let i=0;i<3;i++){const a=u*7+i*2.09;g.beginPath();g.arc(540,880,290+i*24,a,a+1.1);g.strokeStyle=i%2?LM:CR;g.lineWidth=12;g.lineCap='round';g.stroke()}up('อยากได้สปิน?',540,450,128,C.n1-.1,{w:800})});
  A(E(C.n2,.3)*out(C.n5-.05,.3),()=>{const m=eio((T-C.n3+.1)/.5);
    [['P04',290,C.n2+.2,'Solinco','Revolution'],['P08',790,C.n2+1.3,'reString','Zero']].forEach(([k,x,q,b,n],i)=>{const p=B(q,.5);A(E(q,.25),()=>{pack(k,x,mix(760,590,m),mix(560,430,m)*(i?.86:1),(1-p)*(i?.2:-.2));tx(b,x,mix(1130,862,m),36,{c:M2,w:500});tx(n,x,mix(1200,922,m),62,{w:800})})});
    A(1-m,()=>cred(['P04','P08'],540,1310));
    A(m,()=>{const p=eio((T-C.n3-.2)/.8);[290,790].forEach((x,i)=>{hex(x,1105,132,p,i?'#8fd0f0':'#4f8fe0',i?'#d4ecf7':'#b9d6ee',9,.52);if(i&&T>C.n4){const s=cl((T-C.n4-.3)/1.1);g.save();hex(x,1105,140,1,null,null,0,.52);g.clip();A(.55,()=>at(x-240+480*s,1105,1,.5,()=>{g.fillStyle='#fff';g.fillRect(-32,-260,64,520)}));g.restore();A(E(C.n4+.5,.4),()=>{hex(x,1105,152,1,null,LM,10,.52);chip('+ เคลือบผิวลื่น',x,1300,38,F,LM)})}});A(E(C.n3+.7,.3),()=>{tx('หน้าตัด',540,1092,42,{w:500});tx('6 เหลี่ยม',540,1146,48,{w:800})});});});
  // ZERO: the trade-off
  A(E(C.n11,.3),()=>{const k=C.n12;up('Zero ค่อนข้างแข็ง',540,430,104,C.n11,{w:800});A(E(k,.35),()=>tx('ลองผสมกับ Soft Poly',540,535,76,{w:800,c:LM}));
    const m=eio((T-k)/.55);pack('P08',mix(540,270,m),880,mix(560,440,m),0,1,mix(.8,1,B(C.n11)));
    A(m,()=>{at(540,880,B(k+.25,.45),0,()=>{ci(0,0,56,LM);ln(-26,0,26,0,F,12);ln(0,-26,0,26,F,12)});pack('P02',820,880,440,0,1,mix(.7,1,B(k+.35)));tx('reString Zero',270,1175,44);tx('เช่น Hyper-G Soft',820,1175,44)});
    cred(T<k?'P08':['P08','P02'],540,1310)});
  // SNAPBACK
  A(E(C.n5,.3)*out(C.n8-.02,.3),()=>{const a=C.n5,b=C.n6,c=C.n7;tx('SNAPBACK',540,420,128,{w:800,ls:3});
    const sl=eio((T-b-.05)/.75),rt=T-c-.12,sn=rt>0?Math.exp(-4.2*rt)*Math.cos(rt*17):1,sh=105*sl*sn;bedAt(110,560,860,620,sh);
    const st=T<b?0:T<c?1:2;['01 ลูกปะทะ','02 เส้นตั้งเลื่อน','03 ดีดกลับ'].forEach((s,i)=>{const x=232+i*308;A(i<=st?1:.5,()=>chip(s,x,494,33,i===st?LM:F,i===st?F:CR))});
    // ball: arrives, drags the mains sideways, leaves spinning
    let x,y,r=112,al=1;if(T<b){const p=eo((T-a)/.75);x=mix(200,482,p);y=mix(1290,870,p)}else if(rt<0){x=mix(482,482+118,sl);y=870}else{const p=eio(rt/1.1);x=mix(600,1010,p);y=mix(870,430,p);r=mix(112,80,p);al=1-cl((rt-1)/.4)}
    ball(x,y,r,rt>0?rt*13+1:sl*1.2,.93*al);
    if(st===1)arrow(560,1128,560+150*sl+30,1128,HN,13);if(st===2)A(1-cl((rt-1.1)/.4),()=>arrow(690,1128,500,1128,HN,13));
    an('เส้นตั้ง (Main)',300,1246,36,{c:LM,w:700});ln(128,1234,160,1234,LM,16);an('เส้นนอน (Cross)',760,1246,36,{c:M2,w:700});ln(566,1234,598,1234,'rgba(255,255,255,.6)',16);an('ภาพเชิงแนวคิด ไม่ตามสัดส่วนจริง',540,1322,26,{c:M2,w:500})});
  // stroke matters
  A(E(C.n8,.3)*out(C.n11-.05,.3),()=>{const m=eio((T-C.n9+.1)/.5);A(1-m,()=>{tx('ช่วยเพิ่มโอกาส',540,430,96,{w:800});tx('สร้างสปิน',540,540,110,{w:800,c:LM});ball(540,890,215,(T-C.n8)*9);for(let i=0;i<2;i++){const a=(T-C.n8)*9+i*Math.PI;g.beginPath();g.arc(540,890,290,a,a+1.9);g.strokeStyle=CR;g.lineWidth=16;g.lineCap='round';g.stroke()}});
    A(m,()=>{tx('วงสวิงของเรา',540,430,104,{w:800});tx('สำคัญมาก',540,545,112,{w:800,c:LM});
      const p=eio(((T-C.n9-.35)%2.3)/1.05),q=(T-C.n9-.35)%2.3;const X=u=>[mix(250,800,u),mix(1240,820,Math.pow(u,1.25))];g.beginPath();for(let i=0;i<=40*p;i++){const z=X(i/40);g.lineTo(...z)}g.strokeStyle='rgba(221,242,71,.35)';g.lineWidth=58;g.lineCap='round';g.stroke();const z=X(p);
      const hit=.52;if(p<hit)ball(mix(980,575,p/hit),mix(880,1010,p/hit),40,-p*8);else{const u=cl((q-.55)/.9);ball(mix(575,1120,u),1010-4*u*(1-u)*330-u*60,40,u*30)}
      racquet(z[0],z[1],.36,{r:mix(2.0,.55,p),hl:170,mc:LM,cc:CR,mw:12,cw:10});})});
}
// ---------- 5 MULTI
function s5(){bg(1,3);
  A(out(C.m3-.05,.3),()=>{const q=C.m1-.1;up('สวิงไม่เร็วมาก?',540,430,108,q,{w:800,c:CR});
    A(E(q+.3,.3),()=>{const p=mix(0,.42,eio((T-q-.3)/.9));at(540,900,1,0,()=>{g.lineCap='round';g.beginPath();g.arc(0,0,290,Math.PI,0);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=46;g.stroke();g.beginPath();g.arc(0,0,290,Math.PI,Math.PI*(1+p));g.strokeStyle=LM;g.stroke();const a=Math.PI*(1+p);ln(0,0,Math.cos(a)*215,Math.sin(a)*215,CR,14);ci(0,0,24,CR);an('ช้า',-290,78,38,{c:CR});an('เร็ว',290,78,38,{c:CR});tx('ความเร็วสวิง',0,84,36,{c:'rgba(255,255,255,.8)',w:500})})});
    const c=C.m2+.2;A(E(c,.3),()=>chip('ลูกออกจากหน้าไม้ง่ายขึ้น',540,1090,48,LM,F));A(E(c+1.9,.3),()=>chip('หรือชอบฟีลนุ่ม',540,1210,48,CR,F))});
  A(E(C.m3,.3)*out(C.m51-.05,.3),()=>{up('MULTIFILAMENT',540,430,116,C.m3-.1,{w:800,c:LM,ls:1,max:920});up('เอ็นที่ทำจากเส้นใยจำนวนมาก',540,506,46,C.m3+.15,{w:500,c:CR});
    [['P06',290,C.m4,'Tecnifibre','X-One Biphase'],['P11',790,C.m5,'Solinco','Vanquish']].forEach(([k,x,q,b,n],i)=>{const p=B(q,.5);A(E(q,.25),()=>{pack(k,x,860+(1-p)*120,545,(i?1:-1)*(.03+(1-p)*.2));tx(b,x,1198,36,{c:'rgba(255,255,255,.78)',w:500});tx(n,x,1262,56,{c:CR,w:800,max:440})})});A(E(C.m4,.4),()=>cred(['P06','P11'],540,1328,'rgba(255,255,255,.75)'))});
  A(E(C.m51,.35)*out(C.m6-.05,.3),()=>{tx('Solinco',540,362,46,{w:500,c:M2});tx('Vanquish',540,460,112,{w:800});pack('P11',mix(790,300,eo((T-C.m51)/.6)),870,540,-.03);cred('P11',300,1230);
    [['นุ่มนวล','แบบ old-school',C.m51+.35],['เสียงเงียบ','ตอนตีบอล',C.m52],['แรงสะเทือน','น้อย',C.m53]].forEach(([h,d,q],i)=>{const e=E(q,.35),y=600+i*192;A(e,()=>{rr(560+(1-e)*60,y,440,170,30,i?W:LM);tx(h,780+(1-e)*60,y+80,60,{c:F,w:800,max:390});an(d,780+(1-e)*60,y+136,40,{c:F})})})});
  A(E(C.m6,.35),()=>{const q=C.m6,m=eio((T-C.m7+.1)/.5);tx('เส้นใยเล็ก ๆ มัดรวมกัน',540,410,80,{w:800,c:CR,max:900});
    // strands converge into one string
    const p=eio((T-q-.1)/1.3),ys=mix(760,650,m);A(1,()=>{for(let i=0;i<13;i++){const d=i-6;g.beginPath();for(let x=-20;x<=1100;x+=20){const u=x/1080,sp=mix(46,7.2,cl(p*1.9-u*.9)),y=ys+d*sp+Math.sin(u*9+i*1.3+T*1.4)*mix(9,1,p);g.lineTo(x,y)}g.strokeStyle=i%2?'#efe2bd':'#d9c48d';g.lineWidth=11;g.stroke()}});
    A(E(q+.9,.3)*(1-m),()=>{at(540,1090,B(q+.9),0,()=>fibres(0,0,195,cl((T-q-.95)/.8)))});
    A(m,()=>{[['ได้','ฟีลนุ่ม · ส่งลูกง่ายขึ้น',LM,F],['แลก','ความทน มักน้อยกว่า Poly',CR,CB]].forEach(([h,s,b,c],i)=>{const e=E(C.m7+i*.45,.35);A(e,()=>{const y=850+i*200+(1-e)*40;rr(90,y,900,165,34,b);tx(h,200,y+108,74,{w:800,c});ln(312,y+36,312,y+130,'rgba(19,40,74,.25)',4);an(s,350,y+103,49,{al:'left',c:F,w:700,max:610})})})})})}
// ---------- 6 HYBRID
function s6(){bg(0,4);const q=C.y1-.1,sw=eio((T-C.y5-.25)/.7),hl=on(C.y4,.35)*(1-on(C.y5-.05,.3));
  up('HYBRID',540,420,138,q,{w:800,ls:4});up('สองชนิด ในไม้เดียว',540,494,48,q+.2,{w:500,c:LM});
  const mp=eio((T-C.y2-.1)/1.7),cp=eio((T-C.y3-.1)/1.5),mv=eio((T-C.y2+.3)/.6);
  const M=sw<.5?LM:CR,Cc=sw<.5?CR:LM;g.save();g.beginPath();g.rect(0,0,1080,1372);g.clip();
  at(mix(540,350,mv),0,1,0,()=>racquet(0,mix(960,925,mv),mix(.98,.86,mv),{m:T<C.y2?E(q+.4,1.2):mp,c:T<C.y2?E(q+.9,1.2):cp,mc:T<C.y2?'#7f97cc':M,cc:T<C.y2?'#7f97cc':(hl?`rgba(255,255,255,${mix(1,.25,hl)})`:Cc),mw:mix(9,17,hl),hl:150}));g.restore();
  A(mv,()=>{const s=sw;// cards swap places
    const y1=mix(800,1150,s),y2=mix(1150,800,s),wob=Math.sin(s*Math.PI)*70;
    A(E(C.y2+.1,.35),()=>{at(835-wob,y1,1,0,()=>{rr(-165,-120,330,240,30,F);rr(-165,-120,330,16,8,LM);tx('Solinco',0,-50,32,{c:'rgba(255,255,255,.8)',w:500});tx('Tour Bite',0,14,58,{c:CR,w:800});chip('รุ่นปกติ ไม่ใช่ Soft',0,72,25,LM,F)})});
    A(E(C.y3,.35),()=>{at(835+wob,y2,1,0,()=>{rr(-165,-120,330,240,30,W,F,4);rr(-165,-120,330,16,8,'#c9d4ec');pack('P11',-92,10,168);tx('Solinco',66,-14,28,{c:MU,w:500});tx('Vanquish',70,30,36,{c:F,w:800,max:158})})});
    A(E(C.y2+.5,.35)*(1-Math.sin(s*Math.PI)),()=>{tx('เส้นตั้ง (Main)',835,652,40,{c:sw<.5?LM:CR})});A(E(C.y3+.4,.35)*(1-Math.sin(s*Math.PI)),()=>{tx('เส้นนอน (Cross)',835,1002,40,{c:sw<.5?CR:LM})});A(E(C.y3+.1,.35),()=>cred('P11',835,1318))});
  A(hl,()=>chip('เส้นตั้งมีผลต่อฟีลมากกว่า',540,560,42,F,LM));A(E(C.y5+.3,.3),()=>chip('สลับตำแหน่ง = ฟีลเปลี่ยน',540,560,42,HN,F))}
// ---------- 7 THREE QUESTIONS
function ico(i,x,y,c){if(i===0){for(let k=0;k<3;k++){g.beginPath();g.arc(x-6,y+34,34+k*22,-2.3,-.5);g.strokeStyle=c;g.lineWidth=9;g.lineCap='round';g.stroke()}}else if(i===1){ci(x,y,54,null,c,9);ci(x,y,28,null,c,9);ci(x,y,8,c)}else{g.beginPath();for(let k=0;k<=40;k++){g.lineTo(x-60+k*3,y+Math.sin(k/40*Math.PI*4+T*4)*28)}g.strokeStyle=c;g.lineWidth=10;g.lineCap='round';g.stroke()}}
function s7(){bg(1,5);const m=eio((T-C.q5+.1)/.55);up('ถามตัวเอง 3 ข้อ',540,410,112,C.q1-.1,{w:800,c:CR});up('ก่อนขึ้นเอ็นครั้งหน้า',540,484,46,C.q1+.1,{w:500,c:LM});
  [['เราสวิงเร็วแค่ไหน?','วงสวิง',C.q2],['เราอยากแก้อะไรในเกม?','เป้าหมาย',C.q3],['เราชอบฟีลแบบไหน?','ฟีล',C.q4]].forEach(([s,h,q],i)=>{const act=T>=q-.05&&(i<2?T<[C.q3,C.q4][i]:T<C.q5),H=mix(236,140,m),y=mix(555+i*262,540+i*158,m),e=E(C.q1+.5+i*.14,.4),z=act?1.025:1;
    const off=T<q-.05;A(e,()=>at(540,y+H/2+(1-e)*60,z,0,()=>{rr(-460,-H/2,920,H,32,off?'rgba(255,255,255,.09)':act?LM:W,off?'rgba(255,255,255,.28)':null,3);const c=off?'rgba(255,255,255,.5)':F;tx('0'+(i+1),-385,mix(28,20,m),mix(82,58,m),{w:800,c:off?c:act?F:GR});A(1,()=>{tx(h,-300,mix(-22,-14,m),mix(38,28,m),{al:'left',w:600,c:off?c:act?F:GR});tx(s,-300,mix(52,36,m),mix(58,46,m),{al:'left',w:700,c,max:610})});if(!off)at(355,0,mix(.9,.62,m),0,()=>ico(i,0,0,act?F:GR))}))});
  A(m,()=>{const e=E(C.q5,.4);rr(80,1030,920,300,34,F,LG,4);
    tx('ขนาดเอ็น',270,1096,42,{c:CR});tx('ความตึง',760,1096,42,{c:CR});
    [9,13,17].forEach((r,i)=>ci(170+i*100,1160,r*1.35,i===1?LM:'rgba(255,255,255,.45)'));
    const u=C.q6;rr(570,1146,380,26,13,'rgba(255,255,255,.18)');A(E(u,.3),()=>rr(660,1146,200,26,13,LG));const kx=mix(600,760,eio((T-C.q5-.3)/1.2));ci(kx,1159,24,CR,F,6);
    A(E(u+.1,.3)*out(C.q7-.05,.25),()=>an('อยู่ในช่วงที่ไม้และเอ็นรองรับ',540,1276,42,{c:LM,w:700}));A(E(C.q7,.3),()=>{chip('ปรับทีละอย่าง จะได้รู้ว่าอะไรเปลี่ยน',540,1264,42,LM,F)})})}
// ---------- 8 CLOSE
function s8(){bg(0,6);
  A(out(C.c4-.05,.3),()=>{g.save();g.beginPath();g.rect(0,260,1080,1110);g.clip();A(.5,()=>racquet(540,1010,1.55,{fr:'#13284A',mc:'rgba(221,242,71,.55)',cc:'rgba(255,255,255,.35)',bed:'rgba(15,30,60,.5)',mw:7,cw:6}));g.restore();
    up('เอ็นที่เหมาะที่สุด',540,500,110,C.c1-.1,{w:800});
    A(E(C.c2,.3)*mix(1,.4,on(C.c3,.4)),()=>{tx('ไม่จำเป็นต้องเป็น',540,650,64,{w:500,c:M2});tx('เอ็นที่โปรใช้',540,740,74,{w:600,c:M2});const p=eio((T-C.c2-.8)/.4);if(p>0)ln(330,716,330+420*p,716,HN,10)});
    A(E(C.c3,.35),()=>{at(540,985,mix(.9,1,B(C.c3)),0,()=>{rr(-450,-160,900,340,40,F);tx('แต่คือเอ็นที่ทำให้เรา',0,-66,56,{c:CR,w:500});tx('ตีเกมของเรา',0,26,88,{c:LM,w:800});tx('ได้อย่างมั่นใจ',0,126,88,{c:LM,w:800})})});ball(905,mix(300,812,eo((T-C.c3-.5)/.5))-Math.abs(Math.sin(cl((T-C.c3-1)/1.2)*Math.PI*2))*60*Math.exp(-(T-C.c3-1)),T>C.c3+.5?42:0,T*3)});
  A(E(C.c4,.35),()=>{const m=eio((T-C.c5+.1)/.5);
    at(540,mix(640,520,m),mix(B(C.c4,.5),.82,m),0,()=>{rr(-450,-230,900,400,54,F);g.beginPath();g.moveTo(-250,160);g.lineTo(-300,262);g.lineTo(-120,160);g.fillStyle=F;g.fill();tx('ตอนนี้ทุกคน',0,-86,74,{c:CR,w:600});tx('ขึ้นเอ็นตัวไหนอยู่?',0,36,104,{c:LM,w:800});an('คอมเมนต์มาบอกกันนะคะ',0,118,42,{c:CR})});
    A((1-m)*E(C.c4+.6,.4),()=>{['P02','P05','P06','P08','P01'].forEach((k,i)=>pack(k,170+i*185,1110+Math.sin(T*2+i)*8,235,(i-2)*.05,1,mix(.6,1,B(C.c4+.6+i*.09))))});
    A(m,()=>{[['LIKE',0],['SHARE',.55],['FOLLOW',2.46]].forEach(([s,d],i)=>{const q=C.c5+.75+d,p=B(q,.4);A(E(C.c5+.1,.3),()=>{at(225+i*315,850,T>q?mix(.9,1,p):.9,0,()=>{rr(-146,-58,292,116,58,T>q?LM:W,F,4);tx(s,0,20,56,{w:800,c:F})})})});
      A(E(C.c5+.5,.4),()=>{rr(90,960,900,270,36,W,F,4);an('TikTok',150,1060,42,{al:'left',c:MU});tx('@lifeat15_love',930,1064,58,{al:'right',w:700,c:F});ln(150,1096,930,1096,'rgba(19,40,74,.18)',3);an('FB · IG',150,1176,42,{al:'left',c:MU});tx('@lifeat15love',930,1180,58,{al:'right',w:700,c:F})});
      if(XMAS)A(E(C.c5+1.2,.4),()=>{tx('Merry Christmas',540,1306,66,{c:LM,w:800})});an('เครดิตภาพซองเอ็นและแหล่งอ้างอิงอยู่ในแคปชัน',540,XMAS?1354:1300,XMAS?25:28,{c:M2,w:500})})})}
const SC=[[0,s1,1],[C.p1,s2,0],[C.s1,s3,1],[C.n1,s4,0],[C.m1,s5,1],[C.y1,s6,0],[C.q1,s7,1],[C.c1,s8,0]].map(([t,f,d],i)=>[i?t-.36:0,f,d]);
window.renderAt=t=>{T=t;let i=SC.length-1;while(t<SC[i][0])i--;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;SC[i][1]();if(XMAS)xGround();header(SC[i][2],t/TOTAL);for(let k=1;k<SC.length;k++)wipe(SC[k][0],SC[k][2]?CB:F);if(XMAS)xFront();subs()};
window.ready=(async()=>{await Promise.all(['500','600','700','800'].map(w=>document.fonts.load(w+' 40px Kanit','กA')));await document.fonts.load('600 40px Anuphan','กA');await document.fonts.load('700 40px Anuphan','กA');await document.fonts.load('500 40px Anuphan','กA');await loadPacks();await loadXmas();return true})();

// covers (1080x1920, headline kept inside the 4:5 / 3:4 centre crop)
window.cover=title=>{T=2;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;bg(1);
  g.save();racquet(540,title?1010:930,1.36,{fr:'#13284A',bed:'rgba(15,30,60,.55)',mc:'rgba(221,242,71,.62)',cc:'rgba(255,255,255,.36)',mw:8,cw:6,hl:260});g.restore();
  const y=title?1190:960;pack('P01',200,y+25,378,-.06);pack('P07',884,y+25,362,.06);pack('P02',540,y-15,440,0);
  ball(905,title?1455:1260,66,.6);
  if(title){g.shadowColor='rgba(5,15,40,.55)';g.shadowBlur=34;g.shadowOffsetY=8;tx('SOFT เหมือนกัน',540,560,136,{c:'#fff',w:800,max:960});tx('ฟีลต่างกัน?',540,740,178,{c:'#DDF247',w:800,max:960});g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
    chip('TENNIS STRINGS 101 · SPECIAL 03',540,352,34,LM,F);rr(110,1555,860,104,52,CR);tx('อ่านซองเอ็นจริง ก่อนขึ้นเอ็นครั้งหน้า',540,1625,50,{c:F,w:700,max:800});
    ball(395,1748,17);tx('LIFE AT 15 LOVE',428,1761,36,{al:'left',c:CR,ls:3,w:600})}
  if(XMAS){xGround();xFront();if(title)hat(395,1737,19)}
  return cv.toDataURL('image/jpeg',.95).split(',')[1]};
