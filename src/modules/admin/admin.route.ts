import { Router } from "express";
import { renderDashboard } from "./admin.controller";
import { adminUserRouter } from "./users/admin.users.route";
import { adminTopupRouter } from "./topup/admin-topup.route";
import { adminProductRouter } from "./product/admin-product.route";


const router = Router();

//ไปหน้า Dashboard
router.get('/',renderDashboard); 
// ใช้ routerของ adminUserRouter
router.use('/users', adminUserRouter);
router.use('/topup', adminTopupRouter);

router.use('/products', adminProductRouter);

export {router as adminRouter};