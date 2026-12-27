# วิธีรันโปรเจกต์ Ecomerce

รันทุกคำสั่งจากโฟลเดอร์หลัก (โฟลเดอร์ที่มี `package.json`)

## รันทุกวัน

เปิด Docker Desktop ก่อน แล้วรัน:

```bash
docker compose up -d
yarn dev
```

เปิดเว็บที่ http://localhost:3000

หยุดเว็บด้วย `Ctrl + C` แล้วหยุดฐานข้อมูลด้วย:

```bash
docker compose down
```

## ติดตั้งครั้งแรก

ต้องมี Node.js, Yarn และ Docker Desktop

### 1. สร้างไฟล์ `.env` ข้าง `package.json`

```env
HOST=localhost
PORT=3000
DATABASE_URL=postgresql://postgres:1234@localhost:5432/ecommerce
REDIS_URL=redis://:1234@localhost:6379
SECRET=ใส่ค่าสุ่มตรงนี้
```

สร้างค่าสุ่มสำหรับ `SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

ห้าม commit ไฟล์ `.env`

### 2. รันทีละบรรทัด

```bash
yarn install
docker compose up -d
yarn prisma generate
yarn prisma migrate deploy
yarn prisma db seed
yarn dev
```

| คำสั่ง | ทำอะไร |
|---|---|
| `yarn install` | ติดตั้ง package |
| `docker compose up -d` | เปิด PostgreSQL, Redis และ Adminer |
| `yarn prisma generate` | สร้าง Prisma Client |
| `yarn prisma migrate deploy` | สร้างตารางในฐานข้อมูล |
| `yarn prisma db seed` | ใส่ข้อมูลเริ่มต้น **รันครั้งเดียว** รันซ้ำจะ error เพราะหมวดหมู่ซ้ำ |
| `yarn dev` | เปิดเว็บ และรีสตาร์ตเองเมื่อแก้โค้ด |

บัญชีแอดมินสำหรับทดสอบในเครื่อง: `admin` / `admin`

ถ้าสินค้าตัวอย่างขึ้น no-image ให้คัดลอกรูปไปที่โฟลเดอร์อัปโหลด:

```bash
node -e "require('fs').cpSync('public/img','uploads/products',{recursive:true})"
```

## หน้าเว็บที่ใช้

| หน้า | ที่อยู่ |
|---|---|
| เว็บหลัก | http://localhost:3000 |
| แอดมิน | http://localhost:3000/admin |
| Adminer (ดูฐานข้อมูล) | http://localhost:8080 |

ล็อกอิน Adminer: System `PostgreSQL`, Server `postgresql`, Username `postgres`, Password `1234`, Database `ecommerce`

## ฐานข้อมูล (Prisma)

```bash
# หลังแก้ prisma/schema.prisma
yarn prisma migrate dev --name ชื่อสิ่งที่แก้
yarn prisma generate

# ดูว่า migration ครบหรือยัง
yarn prisma migrate status

# เปิดดูและแก้ข้อมูลผ่านเว็บ
yarn prisma studio
```

**ล้างข้อมูลทั้งหมดแล้วเริ่มใหม่ (ข้อมูลหายถาวร):**

```bash
yarn prisma migrate reset
yarn prisma db seed
```

## Docker

```bash
docker compose ps
docker compose logs -f postgresql
docker compose logs -f redis
docker compose restart
docker compose down
```

`docker compose down -v` จะลบฐานข้อมูลทั้งหมดด้วย ใช้เฉพาะเมื่อต้องการล้างจริง ๆ

## Test

ต้องทำก่อนหนึ่งครั้ง:

1. วาง `jest.setup.js` ข้าง `package.json`
2. เพิ่ม `setupFiles: ["<rootDir>/jest.setup.js"],` ใน `jest.config.js`
3. เพิ่มใน `scripts` ของ `package.json`:

```json
"test:db": "cross-env DATABASE_URL=postgresql://postgres:1234@localhost:5432/ecommerce_test prisma migrate deploy",
```

จากนั้น:

```bash
# สร้างฐานข้อมูลสำหรับ test (ครั้งแรก และเมื่อมี migration ใหม่)
yarn test:db

# รันทั้งหมด
yarn test

# รันเฉพาะไฟล์
yarn test shop

# รันใหม่อัตโนมัติเมื่อแก้ไฟล์
yarn test --watchAll
```

## เช็กโค้ดก่อน commit

```bash
yarn tsc --noEmit
yarn test
git status
git add src
git commit -m "fix: อธิบายสิ่งที่แก้"
git push
```

`yarn tsc --noEmit` ไม่แสดงข้อผิดพลาด แปลว่า TypeScript ผ่าน

## ปัญหาที่เจอบ่อย

| ข้อความ | วิธีแก้ |
|---|---|
| `ERROR: Missing env variable` | ไม่มี `.env` หรือใส่ค่าไม่ครบ 5 ตัว |
| `Cannot find module '../generated/prisma/client'` | รัน `yarn prisma generate` |
| `Radis Connection Error` | เปิด Docker แล้วรัน `docker compose up -d` และเช็ก `REDIS_URL` |
| `ECONNREFUSED` ที่ port 5432 | PostgreSQL ยังไม่เปิด รัน `docker compose ps` |
| `The table ... does not exist` | รัน `yarn prisma migrate deploy` |
| `port is already allocated` | มีโปรแกรมอื่นใช้ port นั้นอยู่ ปิดโปรแกรมนั้นก่อน |
| `EADDRINUSE :3000` | มีเว็บเปิดค้างอยู่ ปิดหน้าต่างเดิม หรือเปลี่ยน `PORT` ใน `.env` |
