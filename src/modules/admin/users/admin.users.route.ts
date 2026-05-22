import { Router } from "express";
import { handleUpdateUser, renderAllUsers, rederCreateUserForm, rederUpdateUserForm, handleDelete, handleCreateUser } from "./admin.users.controller";

// หน้านี้ไปส่วนของเว็บในการจัดการข้อมูลของ Admin
const router = Router();

//ไปหน้า User ทั้งหมด
router.get('/', renderAllUsers);

router.get('/create',rederCreateUserForm);  //ไปหน้าสร้างUser โดยเข้าไปที่Path create ของหน้าเว็บ
router.post('/create', handleCreateUser);    //ส่งข้อมูลในการสร้าง user

router.get('/:id/update', rederUpdateUserForm); //ไปหน้า update user
router.post('/:id/update', handleUpdateUser);   //ส่งข้อมูลการ update ของ user

// router.get('/:id/reset-password', renderAdminResetPasswordConfirm);
// router.post('/:id/reset-password', handleAdminResetPassword);

router.post('/:id/delete', handleDelete);   //ส่งข้อมูลการลบ User 
export {router as adminUserRouter};  //นำไปใช้ในFile อื่นๆ โดยใชชื่อ adminUserRouter
