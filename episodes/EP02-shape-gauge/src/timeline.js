// EP02 timeline. All times are VOICE-OVER seconds (vo). Absolute video time = vo + OFF.
window.OFF = 0.4;
window.VO_END = 97.3;
window.END = 101.0;
window.EP_LABEL = 'TENNIS STRINGS 101 · EP.2/3';

window.SHOTS = [
  // hook
  { a: -0.4,  b: 3.08,  k: 'twins' },
  { a: 3.08,  b: 5.62,  k: 'twinShapes' },
  { a: 5.62,  b: 9.04,  k: 'title' },
  // cross-sections + real packs
  { a: 9.04,  b: 10.66, k: 'shapes4' },
  { a: 10.66, b: 13.32, k: 'hero', p: 'hgr',   shape: 'round',  label: 'กลม' },
  { a: 13.32, b: 15.94, k: 'hero', p: 'hg',    shape: 'square', label: '4 เหลี่ยม' },
  { a: 15.94, b: 18.20, k: 'hero', p: 'lynx',  shape: 'hex',    label: '6 เหลี่ยม' },
  { a: 18.20, b: 21.22, k: 'hero', p: 'blast', shape: 'oct',    label: '8 เหลี่ยม' },
  // rough = surface, not shape
  { a: 21.22, b: 25.52, k: 'hero', p: 'rough', label: 'Rough = ผิวสัมผัส', note: 'ตัวอย่างคำบนซองเท่านั้น' },
  { a: 25.52, b: 29.10, k: 'roughVsShape' },
  // two points
  { a: 29.10, b: 32.62, k: 'twoPoints' },
  { a: 32.62, b: 35.88, k: 'broll', clip: 'c1', tag: 'จุดที่ 1 · เอ็น × ลูก', big: 'BALL BITE', big2: 'ขอบเอ็นจับผิวลูก' },
  { a: 35.88, b: 39.76, k: 'ballBite' },
  { a: 39.76, b: 42.06, k: 'broll', clip: 'c2', tag: 'จุดที่ 2 · เอ็น × เอ็น', big: 'SNAPBACK', big2: 'เอ็นเลื่อน แล้วดีดกลับ' },
  { a: 42.06, b: 45.98, k: 'snap', phase: 1 },
  { a: 45.98, b: 50.46, k: 'snap', phase: 2 },
  { a: 50.46, b: 54.26, k: 'snap', phase: 3 },
  // gauge
  { a: 54.26, b: 59.50, k: 'gaugePacks' },
  { a: 59.50, b: 61.80, k: 'gaugeLabel', g: '17' },
  { a: 61.80, b: 64.82, k: 'gaugeLabel', g: '16' },
  { a: 64.82, b: 68.36, k: 'gaugeCircles' },
  { a: 68.36, b: 70.72, k: 'gaugeScale' },
  // breaking strings often
  { a: 70.72, b: 73.12, k: 'broll', clip: 'c3', tag: 'ขนาดเอ็น', big: 'เอ็นขาดบ่อย?', big2: '' },
  { a: 73.12, b: 77.86, k: 'thicker' },
  { a: 77.86, b: 82.86, k: 'checklist' },
  // summary + CTA
  { a: 82.86, b: 101.0, k: 'summary', teaser: 85.24, list: 90.70, cta: 93.48 }
];

// [vo start, vo end, Thai, English]
window.SUBS = [
  [0.00, 3.08, 'เอ็นสีเขียวสองเส้นนี้ ชื่อไฮเปอร์จีเหมือนกัน', 'These two green strings are both called Hyper-G,'],
  [3.08, 5.62, 'แต่เส้นหนึ่งกลม อีกเส้นเป็นสี่เหลี่ยม', 'but one is round and the other is square.'],
  [5.62, 8.76, 'แล้วถ้าเพิ่มเป็นแปดเหลี่ยม ลูกจะหมุนมากขึ้นไหมคะ?', 'So would eight sides make the ball spin more?'],
  [9.04, 10.66, 'ลองดูหน้าตัดกันค่ะ', "Let's look at the cross-sections."],
  [10.66, 13.32, 'Solinco Hyper-G Round เป็นเอ็นกลม', 'Solinco Hyper-G Round is round,'],
  [13.32, 15.94, 'ส่วน Hyper-G รุ่นดั้งเดิมเป็นสี่เหลี่ยม', 'while the original Hyper-G is square.'],
  [15.94, 18.20, 'HEAD Lynx Tour มีหกเหลี่ยม', 'HEAD Lynx Tour has six sides,'],
  [18.20, 21.22, 'และ Babolat RPM Blast มีแปดเหลี่ยม', 'and Babolat RPM Blast has eight.'],
  [21.22, 23.42, 'แล้วคำว่า Rough บนซองล่ะ?', 'What about the word “Rough” on the pack?'],
  [23.42, 25.52, 'คำนี้บอกเรื่องผิวสัมผัสค่ะ', 'It describes the surface texture.'],
  [25.52, 28.82, 'ถ้าจะดูว่าเอ็นมีกี่เหลี่ยม ให้ดูรูปหน้าตัดแยกอีกที', 'To know how many sides a string has, check its cross-section separately.'],
  [29.10, 32.34, 'ทีนี้ทำไมถึงนับเหลี่ยมแล้วฟันธงเรื่องสปินไม่ได้?', "So why can't you judge spin just by counting sides?"],
  [32.62, 33.98, 'ลองดูสองจุดค่ะ', 'Look at two places.'],
  [33.98, 35.88, 'จุดแรกตรงที่เอ็นสัมผัสลูก', 'First, where the string meets the ball.'],
  [36.10, 39.50, 'ขอบเอ็นอาจช่วยจับผิวลูกเวลาที่เราสวิงปาดขึ้น', 'The edges may help grip the ball when you brush up.'],
  [39.76, 42.06, 'จุดที่สองอยู่ตรงที่เอ็นไขว้กันค่ะ', 'Second, where the strings cross.'],
  [42.06, 43.46, 'ตอนลูกกระทบหน้าไม้', 'When the ball hits the racquet,'],
  [43.46, 45.98, 'เอ็นเส้นตั้งอาจเลื่อนไปตามเส้นนอน', 'the main strings may slide along the crosses.'],
  [45.98, 48.86, 'ถ้ามันดีดกลับทันตอนที่ลูกยังสัมผัสหน้าไม้', 'If they spring back while the ball is still on the strings,'],
  [48.86, 50.46, 'ก็ช่วยเพิ่มการหมุนได้', 'that can add spin.'],
  [50.46, 52.70, 'จังหวะนี้เรียกว่า สแนปแบ็ก ค่ะ', "That moment is called snapback."],
  [52.70, 54.26, 'เอ็นกลมก็ทำได้เหมือนกัน', 'Round strings can do it too.'],
  [54.26, 57.28, 'อีกอย่างที่ต้องดูบนซองคือขนาดเอ็นค่ะ', 'The other thing to check on the pack is the gauge.'],
  [57.28, 59.50, 'ลองดู Hyper-G Round รุ่นเดียวกัน', 'Take the same Hyper-G Round:'],
  [59.50, 61.58, 'เบอร์ 17 · 1.20 มม.', 'gauge 17 is 1.20 mm,'],
  [61.80, 64.10, 'ส่วนเบอร์ 16 · 1.30 มม.', 'gauge 16 is 1.30 mm.'],
  [64.10, 64.82, 'เห็นไหมคะ', 'See?'],
  [64.82, 66.94, 'เบอร์มากกว่าแต่เส้นเล็กกว่า', 'The bigger number is the thinner string.'],
  [66.94, 68.36, 'เวลาเทียบข้ามแบรนด์', 'When comparing across brands,'],
  [68.36, 70.72, 'ดูตัวเลขมิลลิเมตรจะง่ายที่สุดค่ะ', 'the millimetre figure is the easiest to go by.'],
  [70.72, 73.12, 'ถ้าใช้ 1.25 แล้วเอ็นขาดบ่อย', 'If your 1.25 keeps breaking,'],
  [73.12, 75.66, 'ลองขยับเป็น 1.30 ในรุ่นเดิม', 'try 1.30 in the same string.'],
  [75.66, 77.86, 'เส้นใหญ่ขึ้นมักทนขาดกว่า', 'Thicker strings usually last longer.'],
  [77.86, 80.30, 'ลองใช้ไม้เดิม ขึ้นปอนด์เท่าเดิม', 'Use the same racquet and the same tension,'],
  [80.30, 82.86, 'แล้วจดว่าตีได้กี่ชั่วโมงก่อนขาดค่ะ', 'and note how many hours you play before it breaks.'],
  [82.86, 84.98, 'ตอนนี้เพื่อน ๆ ใช้เอ็นขนาดไหนกันคะ?', 'What gauge are you using right now?'],
  [85.24, 87.16, 'ตอนสุดท้าย เราจะคุยกันเรื่อง', 'In the last episode we will talk about'],
  [87.16, 90.40, 'ขึ้นกี่ปอนด์ และเอ็นยังไม่ขาด ควรเปลี่ยนเมื่อไหร่ค่ะ', "what tension to use, and when to restring before it breaks."],
  [90.70, 93.28, 'รายการเอ็นในคลิป เราใส่ไว้ในคอมเมนต์แล้วค่ะ', 'The strings in this clip are listed in the comments.'],
  [93.48, 96.14, 'ถ้าชอบคลิปนี้ อย่าลืมกดไลก์ กดแชร์', "If you liked this clip, don't forget to like and share"],
  [96.14, 97.30, 'แล้วติดตามกันด้วยนะคะ', 'and follow along!']
];
