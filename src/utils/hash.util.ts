import bcrypt from 'bcrypt';

//เข้ารหัสแบบถอดรหัสไม่ได้ ข้างใน prisma studio ก็จะมีpasswordที่เราอ่านไม่รู้เรื่อง
const saltRound = 10;
export const hashPassword = async (password: string): Promise<string> => {
    try{
        return await bcrypt.hash(password, saltRound);
    }catch(err){
        const error: any = new Error('Error: hashing password');
        return error;
    }
}

//ฟังชั่นยืนยัน password 
export const verifyPassword = async(password: string, hased: string): Promise<boolean> =>{
    try {
        return await bcrypt.compare(password, hased);
    } catch (error) {
        return false;
    }
};