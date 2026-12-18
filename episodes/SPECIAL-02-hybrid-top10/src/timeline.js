// SPECIAL 02 timeline. All times are VOICE-OVER seconds (vo) on vo/vo_th.wav. Absolute = vo + OFF.
window.OFF = 0.4;
window.VO_END = 106.5;
window.END = 110.0;
window.EP_LABEL = 'TENNIS STRINGS 101 · SPECIAL';

// pair shots: a = start, B = product card shrinks and the racquet appears, M = mains start, C = crosses start, H = highlight line
window.SHOTS = [
  { a: -0.4,  b: 3.60,  k: 'broll', clip: 'B01', tag: 'HYBRID STRINGS', big: 'อยากลองไฮบริด', big2: 'จับคู่อะไรดี?' },
  { a: 3.60,  b: 5.74,  k: 'broll', clip: 'B04', title: true },
  { a: 5.74,  b: 9.75,  k: 'legend', M: 5.9, C: 7.5 },
  { a: 9.75,  b: 19.90, k: 'pair', p: 0, B: 12.30, M: 12.45, C: 14.55, H: 16.10 },
  { a: 19.90, b: 21.60, k: 'broll', clip: 'B02', tag: 'คู่ที่ 2', big: 'ชอบตีท็อปสปิน?', big2: '' },
  { a: 21.60, b: 28.05, k: 'pair', p: 1, B: 23.55, M: 23.65, C: 25.45, H: 26.00 },
  { a: 28.05, b: 37.60, k: 'pair', p: 2, B: 30.35, M: 30.45, C: 31.55, H: 33.00 },
  { a: 37.60, b: 45.75, k: 'pair', p: 3, B: 39.75, M: 39.85, C: 40.85, H: 42.15 },
  { a: 45.75, b: 54.05, k: 'pair', p: 4, B: 49.15, M: 49.30, C: 51.15, H: 51.90 },
  { a: 54.05, b: 61.75, k: 'pair', p: 5, B: 56.55, M: 56.70, C: 58.30, H: 59.30 },
  { a: 61.75, b: 69.35, k: 'pair', p: 6, B: 64.15, M: 64.25, C: 64.95, H: 65.60 },
  { a: 69.35, b: 72.30, k: 'broll', clip: 'B03', tag: 'สามคู่ท้าย', big: 'POLY + POLY', big2: 'โพลีทั้งสองแนว' },
  { a: 72.30, b: 79.60, k: 'pair', p: 7, B: 74.40, M: 74.45, C: 75.15, H: 76.60 },
  { a: 79.60, b: 88.00, k: 'pair', p: 8, B: 81.90, M: 82.00, C: 83.40, H: 84.80 },
  { a: 88.00, b: 94.90, k: 'pair', p: 9, B: 90.55, M: 90.65, C: 92.60, H: 93.40 },
  { a: 94.90, b: 102.60, k: 'summary', page: 0, ask: 98.94 },
  { a: 102.60, b: 110.0, k: 'summary', page: 1, cta: 102.70 }
];

window.SUBS = [
  [0.00, 3.25, 'อยากลองไฮบริด|แต่ไม่รู้จะจับคู่เอ็นอะไรดี?', 'Want to try a hybrid but not sure which strings to pair?'],
  [3.60, 5.70, 'วันนี้มีสิบคู่ให้เลือกค่ะ', 'Here are ten pairs to choose from.'],
  [5.74, 9.05, 'ดูสีเขียวเป็นเส้นตั้ง|สีฟ้าเป็นเส้นนอนนะคะ', 'Green shows the mains, blue shows the crosses.'],
  [9.84, 14.42, 'คู่แรก Champion’s Choice Duo|ใช้ Wilson Natural Gut เป็นเส้นตั้ง', 'Pair one: Champion’s Choice Duo, with Wilson Natural Gut in the mains,'],
  [14.46, 18.42, 'คู่กับ ALU Power Rough|สำหรับคนชอบสัมผัสนุ่มและแรงส่ง', 'and ALU Power Rough in the crosses, for a soft feel and easy power.'],
  [20.12, 24.34, 'คู่ที่ 2 ถ้าชอบตีท็อปสปิน|ลอง RPM Blast เป็นเส้นตั้ง', 'Pair two: if you hit topspin, try RPM Blast in the mains'],
  [24.38, 26.30, 'แล้วเติมความนุ่มด้วย Touch VS', 'and add softness with Touch VS.'],
  [28.18, 32.74, 'คู่ที่ 3 Duo Power|เอา ALU Power ขึ้นคู่กับ Wilson NXT', 'Pair three: Duo Power puts ALU Power with Wilson NXT,'],
  [33.04, 36.10, 'เหมาะกับคนที่ชอบฟีลโพลี|แต่อยากตีสบายขึ้น', 'for players who like poly feel but want more comfort.'],
  [37.74, 42.14, 'คู่ที่ 4 Duo Control|ใช้ 4G Rough คู่กับ NXT Control', 'Pair four: Duo Control pairs 4G Rough with NXT Control,'],
  [42.18, 44.30, 'สำหรับคนที่เน้นคุมระยะลูก', 'for players who focus on controlling depth.'],
  [45.88, 49.24, 'คู่ที่ 5 ถ้าอยากเริ่มจากฟีลนุ่ม|ลอง Duo Feel', 'Pair five: to start with a soft feel, try Duo Feel,'],
  [49.28, 52.55, 'เอา NXT ไว้แนวตั้ง|แล้วใช้ Element แนวนอน', 'with NXT in the mains and Element in the crosses.'],
  [54.20, 58.18, 'คู่ที่ 6 สายสปินที่ชอบเอ็นเหลี่ยม|ลอง Tour Bite เป็นเส้นตั้ง', 'Pair six: spin players who like shaped strings can try Tour Bite in the mains'],
  [58.22, 60.30, 'คู่กับ Vanquish ที่เป็นมัลติค่ะ', 'with the multifilament Vanquish.'],
  [61.90, 65.28, 'คู่ที่ 7 RPM Blast กับ RPM Soft|รู้ไหมคะ', 'Pair seven: RPM Blast with RPM Soft. Did you know'],
  [65.32, 67.85, 'ว่าเส้น Soft ในคู่นี้|ทำจากโพลีเอไมด์', 'the Soft string in this set is made from polyamide?'],
  [69.52, 72.40, 'สามคู่ท้ายเป็นโพลีทั้งสองแนวค่ะ', 'The last three are poly in both directions.'],
  [72.42, 76.60, 'คู่ที่ 8 Hyper-G แบบเหลี่ยม|ขึ้นคู่กับ Hyper-G Round แบบกลม', 'Pair eight: shaped Hyper-G with the round Hyper-G Round,'],
  [76.64, 78.20, 'สำหรับคนชอบปั่นลูก', 'for players who love to spin the ball.'],
  [79.76, 82.00, 'คู่ที่ 9 K-POP จาก Toroline', 'Pair nine: K-POP from Toroline'],
  [82.04, 84.78, 'จับ Wasabi สี่เหลี่ยม|คู่กับ Caviar หกเหลี่ยม', 'puts square Wasabi with hexagonal Caviar'],
  [84.82, 86.45, 'เน้นสปินและความแม่นยำ', 'for spin and precision.'],
  [88.14, 90.64, 'คู่สุดท้าย ถ้าอยากตีลูกให้ลึกขึ้น', 'Last pair: if you want more depth,'],
  [90.68, 94.55, 'ลอง Hyper-G Round เป็นเส้นตั้ง|คู่กับ Mach-10 เป็นเส้นนอนค่ะ', 'try Hyper-G Round in the mains and Mach-10 in the crosses.'],
  [96.28, 98.90, 'เซฟคู่ที่อยากลองไว้บอกช่างได้เลยค่ะ', 'Save the pair you want to try and show your stringer.'],
  [98.94, 102.45, 'แล้วเพื่อน ๆ ใช้เอ็นไฮบริดคู่ไหนกันอยู่|คอมเมนต์มาแชร์กันหน่อยค่ะ', 'Which hybrid are you using? Share it in the comments.'],
  [102.70, 105.24, 'ถ้าชอบคลิปนี้ อย่าลืมกดไลก์ กดแชร์', "If you liked this clip, don't forget to like and share"],
  [105.26, 106.50, 'แล้วติดตามกันด้วยนะคะ', 'and follow along!']
];
