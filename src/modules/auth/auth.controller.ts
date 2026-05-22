import { Request, Response } from "express"
import { login, register } from "./auth.service";

//จัดการให้ลิ้งไปที่ auth/login.html
export const renderLoginFrom = (req: Request, res: Response) =>{
    res.render('auth/login.html');
}

//จัดการเกี่ยวกับ Login
export const handleLogin = async (req: Request, res: Response) =>{
    const {username, password} = req.body;
    try {
        const user = await login(username, password);

        // ถ้ามี ?next= ให้ไปตามนั้นก่อน (เช่น ถูก redirect มาจากหน้าที่ต้อง login)
        const nextFromQuery = req.query.next as string | undefined;
        const nextPage = nextFromQuery
            ? nextFromQuery
            : user.isAdmin
                ? '/admin'
                : '/';

        req.session.user = user;
        
        // save session เมื่อมีการล็อกอินเข้ามา
        req.session.save(() => {
            res.redirect(nextPage);     //ไปหน้า page ต่อไป
        });
    
    } catch (error) {
        res.render('auth/login.html',{
            error: error,
        });
    }
    
};

//จัดการ logout
export const handleLogout = async (req: Request, res: Response) =>{
    //TODO: delete session and redirect to '/'
    req.session.destroy((err) =>{
        if(err){
            throw new Error('Cannot destroy session')
        }
        res.clearCookie("connect.sid");
        return res.redirect('/');
    })
};

//ให้ไปหน้าสมัครเป็นสมาชิก
export const renderRegisterform = (req: Request, res: Response) =>{
    res.render('auth/register.html');
}

//จัดการกับการสมาชิกและบันทึกลง database
export const handleRegister = async(req: Request, res: Response) =>{
    const {name, username, password, ConfirmPassword} = req.body;
    const avatarPath = res.locals.avatarPath;
    try {
        await register(name,avatarPath, username, password, ConfirmPassword);
        res.redirect('/auth/login')
    } catch (error) {
        res.render('auth/register.html', {
            error: error,
        });
    }
}