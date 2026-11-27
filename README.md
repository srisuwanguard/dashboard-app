ใช้เว็บเซอร์วิสตัวกลางทำ PWA Wrapper (ได้ไฟล์ไอคอน ติดตั้งง่าย) สร้างไฟล์ HTML เล็กๆ บน Host ฟรี (เช่น GitHub Pages) ที่ใส่โค้ด Manifest.json และ Service Worker สำหรับทำ PWA (Progressive Web App)# dashboard-app

การทำ PWA Wrapper บน GitHub Pages เป็นวิธีที่เสถียรและมืออาชีพที่สุดสำหรับ Google Apps Script (GAS) ครับ เพราะจะได้ URL สั้นๆ ที่จำง่าย ตั้งชื่อแอปและไอคอนได้เองตามใจชอบ และเวลาคุณอัปเดตเวอร์ชันใหม่ใน GAS (Deploy ใหม่) ก็แค่เข้ามาเปลี่ยนลิงก์ปลายทางในไฟล์เดียว โดยที่ผู้ใช้ไม่จำเป็นต้องลบแล้วติดตั้งแอปใหม่

ขั้นตอนที่ 1: เตรียมไฟล์โปรเจกต์ 4 ไฟล์
สร้างโฟลเดอร์ใหม่ในคอมพิวเตอร์ของคุณ แล้วสร้างไฟล์ทั้ง 4 ไฟล์นี้ไว้ข้างใน:
  1. ไฟล์รูปไอคอน (icon-512.png)
  2. ไฟล์ manifest.json (กำหนดชื่อ สี และไอคอนแอป)
  3. ไฟล์ sw.js (Service Worker สำหรับทำให้เบราว์เซอร์ยอมรับว่าเป็น PWA)
  4. ไฟล์ index.html (หน้าเว็บตัวกลางที่ครอบ GAS ด้วย iframe)

ขั้นตอนที่ 2: ตั้งค่าสำคัญใน Google Apps Script (ห้ามลืม!)
ปกติ Google Apps Script จะบล็อกไม่ให้เว็บภายนอกเอาไปครอบด้วย <iframe> คุณต้องเพิ่มคำสั่ง .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL) ในฟังก์ชัน doGet() ของไฟล์ Code.gs ดังนี้ครับ:

ขั้นตอนที่ 3: นำขึ้น GitHub Pages (ฟรี)
    1. สร้าง Repository ใหม่บน GitHub (ตั้งเป็น Public) เช่นชื่อ my-dashboard-app
    2. อัปโหลดไฟล์ทั้ง 4 ไฟล์ (index.html, manifest.json, sw.js, icon-512.png) เข้าไปใน Repository (สามารถใช้ GitHub Desktop Push ขึ้นไปได้เลย)
    3. ไปที่แท็บ Settings ของ Repository นั้น > เลือกเมนู Pages ทางซ้ายมือ
    4. ตรงหัวข้อ Build and deployment > Branch ให้เลือกเป็น main (หรือ master) แล้วกด Save
    5. รอประมาณ 1–2 นาที รีเฟรชหน้าจอ จะได้ลิงก์เว็บไซต์ของคุณ เช่น 
        [https://username.github.io/my-dashboard-app/]
        (https://username.github.io/my-dashboard-app/)

ขั้นตอนที่ 4: ทดสอบการติดตั้งลงอุปกรณ์
เมื่อเปิดลิงก์ 
[https://username.github.io/my-dashboard-app/]
(https://username.github.io/my-dashboard-app/) 
ขึ้นมา:

- คอมพิวเตอร์ (Chrome / Edge): จะมีไอคอนรูป หน้าจอมีลูกศรชี้ลง (Install) ปรากฏที่มุมขวาของช่องพิมพ์ URL กดติดตั้งได้ทันที
- มือถือ Android (Chrome): จะมีแถบป๊อปอัปด้านล่างเด้งขึ้นมาถามว่า "เพิ่มลงในหน้าจอหลัก" หรือกดจุด 3 จุดแล้วเลือก ติดตั้งแอป
- iPhone / iPad (Safari): กดปุ่ม Share > เพิ่มไปยังหน้าจอโฮม (Add to Home Screen) จะได้ไอคอน icon-512.png และชื่อตามที่คุณตั้งไว้ใน manifest.json เป๊ะๆ


