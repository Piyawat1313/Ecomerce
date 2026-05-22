import { Request, Response } from "express";

export const renderHome = (req: Request, res: Response) => {    //จัดการ url ให้เด้งไปที่ลิ้ง web/home.html
    res.render('web/home.html');
}