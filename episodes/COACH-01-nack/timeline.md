# Timeline — Rough Cut Plan (เป้าหมาย 2:25)

เวลาในตารางคือจังหวะ **ของคลิปฉบับตัดต่อที่เสนอ** ไม่ใช่ timecode ของ raw file; ตรวจไฟล์จริงก่อนกำหนด source in/out

| Edit time | Seq | ภาพ | เสียง | ข้อความ/กราฟิก |
|---|---|---|---|---|
| 0:00–0:05 | 1 | ช็อตโค้ชในคอร์ต เปิด title | เสียงคอร์ตหรือ VO เปิดสั้น | โค้ชคนนี้ที่ฉันรัก / EP.01 โค้ชแน้ค |
| 0:05–0:20 | 1 | โค้ชแนะนำตัว | Original coach sound | ชื่อ / Natchanok Saenyaukhot |
| 0:20–0:50 | 1 | ภาพโค้ช/อดีต/รางวัลจริงที่ได้รับอนุญาต + card ปี | VO Career Highlights | 7 ขวบ, 2008, 2009, 2010, 2026 |
| 0:50–1:25 | 2 | โค้ชพูดถึง Basic; insert ภาพสอนจริง | Original coach sound | BACK TO BASICS + 1–3 คำสำคัญจาก transcript จริง |
| 1:25–1:55 | 3A | โค้ชอธิบายทิปมือซ้าย | Original coach sound หรือเสียงที่อัดใหม่และได้รับการยืนยัน | COACH'S TIP / มือซ้าย; arrow/freeze เฉพาะที่สอนจริง |
| 1:55–2:20 | 3B | พี่เอฟตีตามคำแนะนำ: full speed → replay/freeze ถ้ามีฟุตเทจ | เสียงตีจริง + cue จากโค้ชหรือ VO ที่อนุมัติ | LET'S PUT IT INTO PRACTICE / ป้ายสั้นตรงกับจังหวะ |
| 2:20–2:25 | Closing | โค้ชและลูกศิษย์หรือ end card | “ขอบคุณโค้ชแน้ค...” | Life at 15 Love + ติดตาม EP ถัดไป |

### EDL ให้ Claude สร้างหลังตรวจ raw
| Seq | Source file | Source in | Source out | Transcript/summary | Audio status | Treatment | Edit time | Overlay |
|---|---|---|---|---|---|---|---|---|
| 1 | TBD | TBD | TBD | TBD | TBD | TBD | TBD | TBD |
| 2 | TBD | TBD | TBD | TBD | TBD | TBD | TBD | TBD |
| 3A | TBD | TBD | TBD | TBD | TBD | TBD | TBD | TBD |
| 3B | TBD | TBD | TBD | TBD | TBD | TBD | TBD | TBD |

### Triage กรณีเสียงเสีย
1. จด source filename และ in/out ที่มีปัญหา; ให้สถานะ OK / LOW / NOISY / CLIPPED / SILENT / NO TRACK / UNSURE
2. แยก faint usable audio (ลอง gain/denoise) จากไม่มีคำพูดที่บันทึก (กู้คำพูดไม่ได้)
3. ทำคำถามสำหรับโค้ชอัด Voice Message ใหม่แบบประเด็นสั้น ๆ: Basic ที่อยากฝาก / มือซ้ายควรทำอะไร เมื่อใด เพราะอะไร / สัญญาณว่าทำได้ถูกต้อง หากเนื้อหาเดิมฟังไม่ได้ อย่าเดาคำตอบ
4. หากไม่ได้เสียงใหม่ ใช้ B-roll เฉพาะส่วนที่ภาพสื่อความหมายได้ แล้วให้ VO พี่ขวัญสรุปข้อความที่ได้รับการยืนยัน หรือเว้นช่วงนั้นไว้
5. ส่ง audio issue report + sample rough cut ให้เจ้าของตรวจทานก่อน final
