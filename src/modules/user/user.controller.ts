import { Request, Response } from "express";
import { UserService } from "./user.service";


const userService = new UserService();


export const renderUpdateMeForm = async(req: Request, res:Response) =>{
    res.render('web/users/updateMe.html');
}
export const handleUpdateMe = async(req: Request, res:Response) =>{
    const {name} = req.body;
    const updateData: any = {
        name,
    }
    if(res.locals.avatarPath){
        updateData.avatar = res.locals.avatarPath;
    }

    await userService.update(res.locals.user.id, updateData);
    res.redirect('/');
}

export const renderChangePasswordForm = (req: Request, res:Response) =>{
    res.render('web/users/changePassword.html');
}

export const handleChangePassword = async(req: Request, res:Response) =>{
    const {password, newPassword, ConfirmNewPassword} = req.body;
    await userService.changePassword(res.locals.user.id,password,newPassword,ConfirmNewPassword);
     req.session.destroy((err) =>{
        if(err){
            throw new Error('Cannot destroy session')
        }
        res.clearCookie("connect.sid");
        return res.redirect('/');
    })
}

export const handleDeleteMe = async(req: Request, res:Response) =>{
    await userService.delete(res.locals.user.id);
    req.session.destroy((err) =>{
        if(err){
            throw new Error('Cannot destroy session')
        }
        res.clearCookie("connect.sid");
        return res.redirect('/');
    })
}


export const renderResetPasswordForm = async(req: Request, res: Response) => {
    res.render('web/users/resetPasswordForm.html');
}



// export const handleResetPassword = async(req: Request, res: Response) => {
//     const {tempPassword, newPassword, confirmPassword} = req.body;


//     await userService.verifyTempPasswordAndUpdate(
//         res.locals.user.id, //user id
//         tempPassword,   //รหัสชั่วคราว
//         newPassword,    //รหัสใหม่
//         confirmPassword //ยืนยันรหัสผ่าน

//     );


//     //ถ้าสำเร็จ -->  ลบ session ไปล็อกอินใหม่
//     req.session.destroy((err) => {
//         if(err) throw new Error('Cannot destroy session')
//             res.clearCookie("connect.sid");
//         return res.redirect('auth/login');
//     })
// }



// Form confirm Password
// export const renderAdminResetPasswordConfirm = async(req: Request, res: Response) => {
//     //ดึง id ของ user ที่ต้องการ Reset password
//     const id = req.params.id as  string;

//     // หาข้อมูลของ user เพื่อแสดงบนหน้าเว็บ
//     const user = await userService.findOne(id);

//     res.render('admin/users/resetPasswordConfirm.html', {user});
// }




// สร้างรหัสผ่านชั่วคราว
// export const handleAdminResetPassword = async(req: Request, res: Response) => {
//     const id = req.params.id as string;

//     const {tempPassword, expiryTime} = await userService.resetPasswordByAdmin(id);

//     res.render('admin/users/resetPasswordResult.html', {
//         tempPassword,
//         expiryTime,
//         userId: id
//     });




// }