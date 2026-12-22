# Source: Beyond the Baseline EP.01

- `web/index.html`: ทุกฉาก ข้อความ และตำแหน่งรูป · `web/cover.html`: หน้าปก
- `prep.py`: จุดตัดเสียง ช่วงเว้น ซับ และ SRT · `film.py`: ภาพนิ่ง (`stills`) หรือเรนเดอร์ (`film`)
- `mix.py`, `stems.sh`, `build.sh`: เสียงประกอบ มิกซ์ และรวมไฟล์ final
- `cut.py`: ตัดพื้นหลังตัวนักกีฬา

สคริปต์อ้างโฟลเดอร์ `/home/claude/work/ep` ก่อนรันให้แก้พาธ แล้ววาง `vo/vo_th.wav` เป็น `vo.wav` และ `vo/vo_th_end_raw.mp3` เป็น `end.mp3`
ภาพใน `web/` เป็นสำเนาจาก `assets/` ส่วน `prep.py` ใช้ `cutNN.png` ที่ได้จาก `cut.py`
เพลงใช้ `life.mp3` จาก branch `claude/ep01-court-review` (`assets/music/life.mp3`) วางไว้โฟลเดอร์เหนือสคริปต์
เสียงเอฟเฟกต์ CC0 มาจากสกิล sound-effects
