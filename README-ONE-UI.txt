CENTERBOT WEB RC18.4 + SMART MONITOR V1.9.8 — ONE UI SYSTEM

อัปโหลดไฟล์ทั้งหมดที่ระดับ root ของ repository CENTER-BOT (ไม่สร้างโฟลเดอร์ครอบ)
เก็บ shared/ และ live-status/ ตามโครงสร้างเดิม รวมไฟล์ไอคอนและ manifest

Shared UI Core:
  shared/status.css — สี Graphite, ธีม, ตัวอักษร, การจัดวาง, shell หน้าสาธารณะ
  shared/status.js  — โครงสร้างการ์ด, ข้อความสถานะ, การแสดงผล Worker display API
WEB ใช้ UI core นี้ในส่วนภาพรวม LINE Desktop
SMART MONITOR ใช้ core เดียวกัน และ Windows RC29 เปิดหน้า Monitor เดียวกันด้วย ?desktop=1
โหมด Windows ซ่อนปุ่มติดตั้ง PWA และยังเป็นหน้าสาธารณะอ่านอย่างเดียว ไม่แสดงข้อมูลส่วนตัว
เปลี่ยนสี/ข้อความ/การ์ดส่วนสถานะร่วมครั้งเดียวที่ shared แล้วอัปโหลด GitHub
เปิดหน้าใหม่หรือรีโหลดทุกหน้าที่ใช้งานอยู่; CDN และ cache อาจใช้เวลาสั้น ๆ จึงเห็นไฟล์ใหม่
ธีมที่ผู้ใช้เลือกเก็บแยกในแต่ละเบราว์เซอร์ การตั้งค่าและส่วนควบคุมของ WEB ไม่เปลี่ยน
ไม่แก้ Worker RC4.2, GAS LINE V7.36, HANOI ENGINE V1.0, Telegram หรือระบบส่ง
ทดสอบ shared UI ด้วยข้อมูลจำลองเท่านั้น ไม่ได้ยืนยัน API ออนไลน์หรือการส่ง LINE จริง

RC18.4: SVG icon size fixed. index.html contains an emergency generated CSS snapshot, activated only if shared/status.css fails to load; shared/status.css remains the normal source. Upload the entire shared folder and retain paths.
