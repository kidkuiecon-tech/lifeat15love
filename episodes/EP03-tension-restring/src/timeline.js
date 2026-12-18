// EP03 timeline (series finale). All times are VOICE-OVER seconds (vo). Absolute = vo + OFF.
window.OFF = 0.4;
window.VO_END = 103.64;
window.END = 107.3;
window.EP_LABEL = 'TENNIS STRINGS 101 · EP.3/3';

window.SHOTS = [
  { a: -0.4,  b: 2.2,   k: 'versus' },
  { a: 2.2,   b: 4.6,   k: 'broll', clip: 'B01', tag: 'ขึ้นกี่ปอนด์ดี?', big: 'ใครเลือกถูก?', big2: '' },
  { a: 4.6,   b: 9.42,  k: 'throat' },
  { a: 9.42,  b: 14.42, k: 'range' },
  { a: 14.42, b: 18.24, k: 'machine' },
  { a: 18.24, b: 21.44, k: 'startTitle' },
  { a: 21.44, b: 33.06, k: 'startSplit' },
  { a: 33.06, b: 35.08, k: 'broll', clip: 'B02', tag: 'ทดลองทีละ 2 ปอนด์', big: 'เหมาะกับเราไหม?', big2: '' },
  { a: 35.08, b: 39.58, k: 'dial' },
  { a: 39.58, b: 43.40, k: 'dial' },
  { a: 43.40, b: 46.74, k: 'dial' },
  { a: 46.74, b: 49.20, k: 'dial' },
  { a: 49.20, b: 52.06, k: 'broll', clip: 'B03', tag: 'ทดลองแบบแฟร์ ๆ', big: 'เปลี่ยนแค่', big2: 'ความตึง' },
  { a: 52.06, b: 55.12, k: 'variables' },
  { a: 55.12, b: 59.64, k: 'checks3' },
  { a: 59.64, b: 63.12, k: 'cross' },
  { a: 63.12, b: 67.50, k: 'notch' },
  { a: 67.50, b: 72.12, k: 'stuck' },
  { a: 72.12, b: 76.58, k: 'broll', clip: 'B04', tag: 'จุดที่ 3', big: 'คุมความลึก', big2: 'ได้เหมือนเดิม?' },
  { a: 76.58, b: 80.40, k: 'decay' },
  { a: 80.40, b: 85.34, k: 'decide' },
  { a: 85.34, b: 93.68, k: 'notebook' },
  { a: 93.68, b: 107.3, k: 'summary', list: 93.68, finale: 96.22, cta: 99.88 }
];

window.SUBS = [
  [0.00, 4.18, 'เพื่อนขึ้นเอ็น 55 ปอนด์ เราขึ้น 45 ใครเลือกถูกคะ?', 'My friend strings at 55 lbs and I string at 45. Who got it right?'],
  [4.60, 6.70, 'ลองพลิกดูตรงคอไม้ของเราก่อนค่ะ', 'First, flip your racquet and check the throat.'],
  [6.70, 9.04, 'มองหาคำว่า String Tension', 'Look for the words “String Tension”.'],
  [9.42, 14.42, 'สมมติว่าไม้ระบุ 45–55 ปอนด์ ค่ากลางก็คือ 50 ค่ะ', 'Say it reads 45–55 lbs: the midpoint is 50.'],
  [14.42, 17.94, 'ตัวเลขที่เราบอกช่าง คือแรงดึงที่ตั้งบนเครื่องตอนขึ้นเอ็น', 'The number you give your stringer is the pull set on the machine.'],
  [18.24, 21.44, 'ถ้าเพิ่งลองไม้รุ่นนี้ Tennis Warehouse แนะนำว่า', 'If the racquet is new to you, Tennis Warehouse suggests:'],
  [21.44, 26.66, 'ถ้าใช้ Synthetic Gut, มัลติ หรือเอ็นธรรมชาติ ลองเริ่มที่ค่ากลางได้เลยค่ะ', 'with synthetic gut, multifilament or natural gut, start at the midpoint.'],
  [26.66, 30.68, 'ส่วนโพลีที่มักจะแข็งกว่า ลองต่ำกว่าค่ากลาง 2 ปอนด์', 'With stiffer poly, try 2 lbs below the midpoint.'],
  [30.68, 33.06, 'ไม้ตัวอย่างนี้ก็จะเป็น 48 ค่ะ', 'For this example racquet, that is 48.'],
  [33.06, 34.76, 'แล้วจะรู้ได้ยังไงว่าเหมาะกับเรา?', 'So how do you know it suits you?'],
  [35.08, 39.36, 'สมมติใช้มัลติ 50 ปอนด์ สวิงตามปกติแล้วลูกยังตกสั้น', "Say you use multi at 50 lbs and normal swings still land short."],
  [39.58, 43.00, 'อยากให้ลูกไปลึกขึ้น ครั้งหน้าลองลดเหลือ 48', 'If you want more depth, try 48 next time.'],
  [43.40, 46.44, 'ถ้าตีเลยเส้นหลังบ่อย อยากลองเพิ่มการควบคุม', 'If you often hit long and want more control,'],
  [46.74, 49.20, 'ลองขยับจาก 50 เป็น 52 ค่ะ', 'try moving from 50 to 52.'],
  [49.20, 52.06, 'ใช้ไม้เดิม เอ็นรุ่นเดิม ขนาดเดิม', 'Same racquet, same string, same gauge,'],
  [52.06, 54.76, 'เปลี่ยนแค่ความตึง จะได้รู้ว่าชอบแบบไหน', 'change only the tension, and you will learn what you like.'],
  [55.12, 57.54, 'ทีนี้ เอ็นยังไม่ขาด ต้องเปลี่ยนไหม?', "Now, if the strings haven't broken, should you change them?"],
  [57.88, 59.64, 'ลองสังเกต 3 อย่างค่ะ', 'Check three things.'],
  [59.64, 63.12, '1 ดูตรงจุดที่เอ็นไขว้กัน มีรอยบากลึกไหม', 'One: where the strings cross, are there deep notches?'],
  [63.46, 66.96, 'ถ้าใช้มัลติ ดูด้วยว่าเส้นใยรุ่ยจนบางลงมากหรือยัง', 'With multi, also check whether fraying has thinned the string a lot.'],
  [67.50, 72.12, '2 สังเกตเอ็นเส้นตั้งที่เคยดีดกลับ ตอนนี้เลื่อนแล้วค้างบ่อยขึ้นไหม', 'Two: do mains that used to snap back now slide and stay out of place more often?'],
  [72.12, 76.58, '3 เวลาตีลูกเดิม ๆ เรายังคุมความลึกได้เหมือนเดิมหรือเปล่า?', 'Three: on your usual shots, can you still control depth like before?'],
  [76.80, 79.80, 'เอ็นค่อย ๆ เสียความตึง และเสียดสีกันมากขึ้นได้', 'Strings gradually lose tension and can rub against each other more.'],
  [79.80, 83.52, 'ถ้าเอ็นสึกมาก หรือฟีลเปลี่ยนต่อเนื่องจนคุมลูกยาก', 'If they are badly worn, or the feel keeps changing until control is hard,'],
  [83.68, 85.34, 'ก็ถึงเวลาลองเปลี่ยนค่ะ', "it's time to try a restring."],
  [85.34, 87.60, 'ครั้งหน้าที่ขึ้นเอ็น ถ่ายรูปซอง', 'Next time you restring, photograph the pack,'],
  [87.60, 90.66, 'จดปอนด์ วันที่ขึ้น และชั่วโมงที่ตีไว้', 'note the tension, the date and the hours you play,'],
  [90.66, 93.38, 'จะได้รู้ว่าเอ็นชุดหนึ่งอยู่กับเราได้นานแค่ไหน', 'so you know how long one set lasts you.'],
  [93.68, 95.86, 'แล้วเพื่อน ๆ ใช้เอ็นอะไร กี่ปอนด์กันคะ?', 'Which string and tension are you using?'],
  [96.22, 99.50, 'ขอบคุณที่ดู Tennis Strings 101 ครบทั้ง 3 ตอนนะคะ', 'Thank you for watching all three episodes of Tennis Strings 101.'],
  [99.88, 102.50, 'ถ้าชอบคลิปนี้ อย่าลืมกดไลก์ กดแชร์', "If you liked this clip, don't forget to like and share"],
  [102.50, 103.64, 'แล้วติดตามกันด้วยนะคะ', 'and follow along!']
];
