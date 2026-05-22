import { error } from "node:console";

export function validatePasswordPolicy(password: string): void {
    const letters = (password.match(/[A-Za-z]/g) || []).length;
    const digits = (password.match(/\d/g) || []).length;

    if(letters < 5 || digits < 4){
        const error: any = new Error("รหัสผ่านต้องมีอย่างน้อย 5 ตัวและตัวเลขต้องมีอย่างน้อย 4 ตัว");
        
        error.statusCode = 400;
        throw error;
    }

}
