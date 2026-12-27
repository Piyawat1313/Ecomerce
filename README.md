# Ecomerce

[![Test](https://github.com/Piyawat1313/Ecomerce/actions/workflows/test.yml/badge.svg)](https://github.com/Piyawat1313/Ecomerce/actions/workflows/test.yml)

ระบบร้านค้าออนไลน์ที่มีกระเป๋าเงินในตัว ลูกค้าเติมเงิน เลือกสินค้า และสั่งซื้อได้ ส่วนแอดมินจัดการสินค้า ตรวจสลิปเติมเงิน และอัปเดตการจัดส่ง

โปรเจกต์นี้เน้น **ความถูกต้องของเงินและสต็อกเมื่อมีหลายคำสั่งเข้ามาพร้อมกัน**

![หน้าสินค้า](doc/images/products.png)

## ฟีเจอร์

**ลูกค้า**
- สมัครสมาชิก ล็อกอิน แก้โปรไฟล์ และเปลี่ยนรหัสผ่าน
- ดูสินค้า จัดการตะกร้า และสั่งซื้อด้วยเงินในกระเป๋า
- แจ้งเติมเงินพร้อมแนบสลิป และดูประวัติธุรกรรม
- ดูคำสั่งซื้อและสถานะการจัดส่ง

**แอดมิน**
- จัดการสินค้าและผู้ใช้
- อนุมัติหรือปฏิเสธการเติมเงิน
- อัปเดตสถานะและเลขพัสดุ

## Tech stack

| ส่วน | เครื่องมือ |
|---|---|
| Backend | Node.js, TypeScript, Express 5 |
| ฐานข้อมูล | PostgreSQL 16, Prisma 7 |
| Session | Redis |
| หน้าเว็บ | Nunjucks |
| Test และ CI | Jest, GitHub Actions |
| Environment | Docker Compose |

## ปัญหาที่เจอและวิธีแก้

| ปัญหา | ก่อนแก้ | วิธีแก้ | หลังแก้ |
|---|---|---|---|
| 5 คนแย่งซื้อของชิ้นสุดท้าย | สต็อก -4 | เช็กและตัดสต็อกใน query เดียว ด้วยเงื่อนไข `stock >= quantity` | ซื้อได้ 1 คน สต็อก 0 |
| กดสั่งซื้อซ้ำ 3 ครั้ง (มีเงิน 100) | เงิน -200 | หักเงินเมื่อยอดพอเท่านั้น และ rollback ถ้าตะกร้าถูกสั่งซื้อไปแล้ว | สำเร็จครั้งเดียว |
| กดอนุมัติเติมเงิน 500 ซ้ำ 3 ครั้ง | เงินเข้า 1,500 | เปลี่ยนสถานะเฉพาะรายการที่ยังเป็น `PENDING` | เงินเข้า 500 |
| ใส่จำนวนสินค้าติดลบ | สั่งซื้อแล้วเงินเพิ่ม | ตรวจจำนวนก่อนเพิ่มลงตะกร้า | ถูกปฏิเสธ |

การสั่งซื้อทำงานใน transaction เดียว ถ้าขั้นไหนพลาด ทุกอย่างย้อนกลับ:

```mermaid
flowchart LR
    A[ตัดสต็อก] --> B[สร้างคำสั่งซื้อ<br/>และการจัดส่ง] --> C[หักเงิน] --> D[บันทึกธุรกรรม] --> E[ล้างตะกร้า] --> F[Commit]
    A -. ของไม่พอ .-> R[Rollback]
    C -. เงินไม่พอ .-> R
    E -. ตะกร้าถูกสั่งซื้อไปแล้ว .-> R
```

โค้ดหลัก: [`order.service.ts`](src/modules/order/order.service.ts), [`admin-topup.service.ts`](src/modules/admin/topup/admin-topup.service.ts)

## วิธีรัน

ต้องมี Node.js 22, Yarn และ Docker

สร้างไฟล์ `.env`:

```bash
yarn install
docker compose up -d
yarn prisma generate
yarn prisma migrate deploy
yarn prisma db seed
yarn dev
```

เปิด http://localhost:3000 บัญชีแอดมินสำหรับทดลองในเครื่องคือ `admin` / `admin`

คำสั่งอื่นและวิธีแก้ปัญหาอยู่ที่ [doc/run-project.md](doc/run-project.md)

## Test

```bash
yarn test:db
yarn test
```

Test ใช้ PostgreSQL จริงในฐานข้อมูลแยก และจำลองคำสั่งที่เข้ามาพร้อมกัน ดูได้ที่ [`shop.test.ts`](src/__tests__/shop.test.ts) GitHub Actions รัน type check และ test ทุกครั้งที่ push เข้า `main` หรือเปิด pull request

## โครงสร้าง

```text
src/
  modules/      แยกตามฟีเจอร์ เช่น order, cart, wallet, topup, admin
  middlewares/  ตรวจการล็อกอินและสิทธิ์แอดมิน
  lib/          Prisma, Redis, session และการอัปโหลด
  __tests__/    test
prisma/         schema, migration และข้อมูลเริ่มต้น
views/          หน้าเว็บ
```

## ข้อจำกัดและสิ่งที่จะทำต่อ

- เปลี่ยนจำนวนเงินจาก `Float` เป็น `Decimal`
- เพิ่ม CSRF protection, rate limit และ validation ให้ครบทุกฟอร์ม
- การเติมเงินยังให้แอดมินตรวจสลิปเอง ยังไม่ได้เชื่อม payment gateway
