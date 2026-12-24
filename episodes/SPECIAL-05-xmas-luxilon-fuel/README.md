# SPECIAL 05 · X'Mas String Ho ho ho — Luxilon Fuel 125

**เวอร์ชัน Wilson Thailand · สั่งซื้อทาง TikTok** (เวอร์ชัน CV Collective อยู่ที่ branch `special05-production`)

คลิปคริสต์มาส 2026 · 9:16 (1080×1920) · 37.5 วินาที · เอ็นที่โค้ชนุ่นใช้ คู่กับ Wilson Defyer

| ไฟล์ | คืออะไร |
|---|---|
| [output/SP05_final.mp4](output/SP05_final.mp4) | คลิปตัวจริง |
| [output/SP05_cover_9x16.jpg](output/SP05_cover_9x16.jpg) | หน้าปก |
| [output/SP05_spec_poster.jpg](output/SP05_spec_poster.jpg) | ภาพสรุปสเปก |
| [output/SP05_captions.md](output/SP05_captions.md) | Caption แบบยาวและแบบสั้น |
| [narration_th.txt](narration_th.txt) | บทพากย์ |
| `vo/` | เสียงพากย์ต้นฉบับ และเสียงมิกซ์สุดท้าย |
| `build/` | โค้ดและภาพสำหรับแก้ไขรอบต่อไป |

## ที่มา
- สเปกและคะแนน: อ่านจากซอง Luxilon Fuel 125 เป็นคะแนนของผู้ผลิต ไม่ใช่ผลทดสอบเอง
- "เหมาะกับใคร": ประเมินจากสเปก
- ซานต้าและต้นสน 2D: สร้างด้วย Canva AI
- เพลง: Jingle Bells (สาธารณสมบัติ) สังเคราะห์ใหม่ด้วย `build/music.py`
- ภาพซองเอ็น: เจ้าของงานส่งมา ยังไม่ได้ยืนยันสิทธิ์เผยแพร่ ตัดส่วนสติกเกอร์ราคาออกแล้ว

## แก้ไขรอบต่อไป
- คลิปดิบโค้ชนุ่นไม่ได้อยู่ใน repo เพราะเป็น public ให้วางเองที่ `build/raw/coach_noon.mp4`
- ฟอนต์วางที่ `build/fonts/`: Anuphan.ttf, Kanit-Bold.ttf, Kanit-SemiBold.ttf, Kanit-ExtraBold.ttf (Google Fonts)
- ดูตัวอย่างเฟรม: `python3 render.py t 1,5,20` · render: `python3 render.py full 0` แล้ว `full 1` แล้วต่อ `part0.mp4` + `part1.mp4` เข้ากับ `vo/final_mix.m4a`
- หน้าปก: `python3 cover.py`

ก่อนโพสต์: ยืนยันกับ Wilson Thailand ว่ามี Luxilon Fuel 125 ขายทาง TikTok จริง

ห้ามเผยแพร่โดยอัตโนมัติ
