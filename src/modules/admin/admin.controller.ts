import { Request, Response } from "express";

//จัดการกับหน้า dashboard ของ admin
export const renderDashboard = (req: Request, res: Response) =>{
    res.render('admin/dashboard.html');
}