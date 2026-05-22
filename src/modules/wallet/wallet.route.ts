import { Router } from "express";
import { requireAuthen } from "../../middlewares/auth.middleware";
import { showWallet } from "./wallet.controller";




const router = Router();

// ไปหน้า wallet
router.get('/', requireAuthen, showWallet);

export {router as walletRouter};