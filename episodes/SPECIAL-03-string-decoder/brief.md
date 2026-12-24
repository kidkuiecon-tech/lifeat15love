# Editing brief | The String Decoder
**เป้าหมาย:** 135–150 วินาที เมื่ออ่านจริง ถ้าพากย์เกิน 150 วินาทีให้ลดช่วงรายการชื่อรุ่น/เว้นจังหวะ ไม่เร่งเสียงหรือเปลี่ยนสารสำคัญ
**Style:** Life at 15 Love: friendly tennis-curious, credible, actual products, natural court light, warm cream / tennis-ball lime / deep forest, navy ink. Bold Thai sans legible, visual hierarchy. Visuals change every 2–4s but keep pack visible ≥2s. No music added by default. Original VO or user-approved narration. No watermark masking.
**Output:** 1080×1920, 30fps (match source where needed), 48kHz voice, MP4 H.264, Thai SRT, 9:16 cover + clean cover with no title, credits file. Keep titles/safe area ~100 px sides, 170 px top, 300 px bottom. Never auto-publish.

| Time (target) | Scene and VO intent | Visual / asset IDs | On-screen text |
|---|---|---|---|
| 00–12 | Hook: confusing packs | Shoot own real packs on countertop, rack focus. P01 P02 P06; if unavailable, use G01 | SOFT เหมือนกัน ฟีลต่างกัน? |
| 12–26 | Poly family | P05 P01; full closeup, label; swing B-roll shot by owner | POLY / คุมเกมเมื่อสวิงเร็ว |
| 26–42 | 4G Soft vs original 4G, not all Poly identical | P05→P01; highlight 4G Soft word, no false side-by-side performance rankings | 4G Soft · เน้นการรักษาความตึง / Soft เมื่อเทียบ 4G |
| 42–57 | Soft still Poly | P02 P03 P07; use G01 transition; not saying same stiffness | SOFT POLY ≠ MULTIFILAMENT |
| 57–78 | Shape and snapback | P04 P08; G02 three beats; owner slow-motion rally | รูปทรง + การเลื่อน/ดีดกลับ + วงสวิง |
| 78–97 | Multi as different construction | P06 P11; G01; close up frayed own strings only if appropriate | MULTIFILAMENT / เส้นใยหลายเส้น |
| 97–113 | Hybrid example | G03; P03 is Tour Bite Soft, DO NOT use to depict Tour Bite non-Soft; use word card Tour Bite and P11. If actual Tour Bite non-Soft shot available, use that. | เส้นตั้ง (Main) · Tour Bite / เส้นนอน (Cross) · Vanquish |
| 113–132 | 3 questions & change one variable | G04; record owner speaking near court | วงสวิง · เป้าหมาย · ฟีล |
| 132–150 | CTA | owner hold racket; clean final title card | ขึ้นเอ็นตัวไหนอยู่? |

**Packshot asset mapping:** P01–P11 correspond to actual JPG/PNG files under `assets/packs/`. Resolve filenames from `assets_manifest.csv` and `assets/photo_references.md`. Use in preview; permission clearance required for final public release. P05 and P06 depict set packs, not reels. All packshots are 512×512; place as product cards and avoid extreme enlargement.

Timing is scaffold, conform all captions to final recorded VO. If user supplies transcript, update VO and scene mapping before final.
### B-roll own footage shot list
1. ถ่ายซองจริงด้านหน้าเรียง 3–5 ซอง, จากนั้น macro ให้เห็นรุ่น Soft และขนาด (ถ่ายเฉพาะซองที่มี)
2. ถ่ายมือจับไม้ ชี้เส้นตั้ง/เส้นนอน, ดันเอ็นด้านข้างอย่างเบามือในหลายเฟรมเพื่อประกอบ snapback (ไม่อ้างว่าเป็นผลทดสอบ)
3. ถ่ายตี forehand topspin และ rally จริง ช็อตข้าง/หลัง (ไม่ใช้คลิปการแข่งขันจากภายนอกหากไม่เคลียร์สิทธิ์)
4. ถ่ายเอ็น multifilament ที่ใช้งานแล้วให้เห็นโครงสร้างถ้ามี ไม่อ้างสภาพเสียหายหากไม่มีภาพ
5. ถ่ายไม้ Hybrid สองสีจริงแล้วระบุเส้นตั้ง/เส้นนอนตามที่ขึ้นจริง หรือใช้ G03 แบบจำลอง
### Cover
Headline: **SOFT เหมือนกัน ฟีลต่างกัน?**  
Sub: อ่านซองเอ็นจริง ก่อนขึ้นเอ็นครั้งหน้า  
Visual: own cleared packshots / own racket closeup; not generated copies of packaging.
### Caption
เส้นเอ็นไม่ได้มีแค่ “แข็ง” กับ “นุ่ม” 🎾 คำว่า Soft บนซอง ไม่ได้หมายความว่าเอ็นทุกตัวมีฟีลเดียวกัน วันนี้มาชวนดูซองจริง แล้วเลือกตามวงสวิง ลูกที่เราอยากได้ และฟีลที่เราชอบกันค่ะ ตอนนี้ทุกคนขึ้นเอ็นตัวไหนอยู่? #lifeat15love #TennisStrings #เทนนิส #เอ็นเทนนิส
