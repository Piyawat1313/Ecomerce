import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg} from "@prisma/adapter-pg";
import { config } from "../config";

const adapter = new PrismaPg({
    connectionString: config.dbUrl
});

//ต้องแปลง unknow ก่อนแล้วค่อยแปลงเป็น Prisma 
const globalForPrisma = globalThis as unknown as {prisma: PrismaClient};

//ถ้าเป็น object prisma ให้เป็น prisma ถ้าไม่เป็นให้สร้างเป็น object prismaClient
export const prisma = globalForPrisma.prisma || new PrismaClient({adapter: adapter});

if(!config.isProd){
    globalForPrisma.prisma = prisma;
}
