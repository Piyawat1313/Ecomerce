# TODO

## Modules

- [X] Auth
- [X] User
- [X] Admin (Topup feature)
- [X] Wallet
- [X] Product
- [X] Cart
- [X] Order
- [X] Shipment
- [X] Upload

### Utils
- [x] hash function (2026-02-07)

### Auth

- [X] service
    - [X] login
    - [X] register
- [X] session
- [X] middleware
    - [X] requireAuth
    - [X] requireAdmin
- [X] views
    - [X] register
    - [X] login
    - [X] logout

### User (Admin, Customer) isAdmin = true, false
- [X] model
    - [X] User
    - [X] BasicAuth
- [X] seed for admin
- [x] multer for upload
- [X] service
    - [X] create new user (Register)
    - [X] get all users  (findAll)
    - [X] get an user by id
    - [X] update an user
    - [X] delete an user

- [X] views
    - [X] me
        - [X] view profile
        - [X] update profile
        - [X] delete me
    - [X] admin
        - [X] list users
        - [X] create new user
        - [X] view user's profile
        - [X] update user's profile
        - [X] delete an user

### Topup Wallet(เติมเงิน)
- [X] user อัพโหลดรูปการโอนเงินเข้ามา
- [X]admin ตรวจสอบรูป
    - [X] ถ้าสำเร็จ admin เพิ่มเงินให้ user หรือกด approve
    - [X] ถ้าไม่สำเร็จ admin กด reject(ตีข้อมูลกลับไปว่าเติมเงินไม่สำเร็จ)


https://www.facebook.com/share/p/1Lf4o7Qpt2/