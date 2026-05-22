import path from "path";
import dotenv from "dotenv";

//set path environment
dotenv.config({
    path: path.resolve(__dirname, "..", ".env"),
});

//จัดการเรื่อง key ใน dotEnv
const getEnv = (key: string): string => {
    const value = process.env[key];
    if(!value){
        throw new Error("ERROR: Missing env variable");
    }
    return value;
}

//จัดการกับระบบ server
export const config = {
    isProd: getEnv('NODE_ENV') === 'production',
    host: getEnv('HOST'),
    port: Number(getEnv('PORT')),
    dbUrl: getEnv('DATABASE_URL'),
    redisUrl: getEnv('REDIS_URL'),
    secret: getEnv('SECRET'),
} as const;

