// connect
import {RedisStore}  from "connect-redis";
import session from "express-session";
import { redisConnection } from "./redis";
import { config } from "../config";

// client เก็บ session 
const sessionStore = new RedisStore({
    client: redisConnection,
    prefix: 'sess',
});

//นำ session ไปใช้ในไฟล์ server
export const sessionConfig = session({
    store: sessionStore,  //เก็บ session 
    secret: config.secret,      //เก็บ secret
    resave: false,      //ไม่ต้อง save ใหม่
    saveUninitialized: false,
    cookie: {   //จัดการเรื่อง cookie
        secure: config.isProd,
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24, //ตั้ง cookie ไว้ที่ 1 วัน
    }
})
