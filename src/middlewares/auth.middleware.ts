import { NextFunction } from "express";
import {Request, Response} from "express"

//user เข้าเว็บและเช็คsession
export const requireAuthen = (req: Request, res: Response, next: NextFunction) =>{
    if(req.session && req.session.user){    //check session ที่ user login เข้ามา
        return next();
    }

    return res.redirect(`/auth/login?next=${req.originalUrl}`);     //ไป url เดิม
}

// user loginเข้ามา
export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    requireAuthen(req, res, () =>{
        if(req.session.user?.isAdmin === true){ //เช็คว่าเป็น Admin หรือไม่ 
            return next();
        }
        req.flash('danger', 'Access denied');
         return res.redirect('/');
    })
}