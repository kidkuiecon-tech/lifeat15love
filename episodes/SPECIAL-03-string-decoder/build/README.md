# SP03 · The String Decoder — ไฟล์โปรเจกต์
- `src/scenes.js` ฉากทั้ง 8 และปก · `src/lib.js` สี ฟอนต์ ตัวช่วยวาด · `src/timeline.js` เวลาและซับ (สร้างจาก build_vo.py)
- `packs/` ซองจริงที่ลบพื้นหลังแล้ว เปลี่ยนเป็นภาพถ่ายเองได้โดยใช้ชื่อไฟล์เดิม
- `vo/` บทคำอ่าน เสียงต้นฉบับ และเสียงที่ใช้ในคลิป

ต้องมี python3 + playwright + google-chrome + ffmpeg (คำสั่ง stills ต้องมี opencv-python ด้วย)

    mkdir -p build out
    python3 src/splice_d2.py                       # ต่อประโยคที่เพิ่มในดราฟต์ 2
    python3 src/build_vo.py                        # เสียง + ซับ + timeline
    python3 src/render.py stills build/x.jpg 10 20 # ดูภาพนิ่งวินาทีที่ 10, 20
    python3 src/render.py covers
    python3 src/render.py video 0 4491 build/v.mp4
    ffmpeg -i build/v.mp4 -i vo/vo_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k out/SP03.mp4
    python3 src/carousel.py                        # IG carousel 10 สไลด์
    python3 src/render.py video 0 4491 build/x.mp4 --xmas   # ฉบับคริสต์มาส ใช้เสียง vo/xmas_mix.m4a

เสียงมิกซ์ฉบับคริสต์มาส (บทพากย์ + เพลง) อยู่ที่ `vo/xmas_mix.m4a` · ไฟล์ .wav ไม่ได้เก็บใน repo ให้รัน splice_d2.py และ build_vo.py เพื่อสร้างใหม่
ไฟล์ที่ส่งออกแล้วอยู่ใน `../output/`
