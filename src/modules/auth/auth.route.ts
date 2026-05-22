import { Router } from "express";
import { handleLogin, handleLogout, handleRegister, renderLoginFrom, renderRegisterform } from "./auth.controller";
import { avatarsUpload, resizeAvatar } from "../user/user.uploads";


const router = Router();
router.get("/login", renderLoginFrom);
router.post('/login', handleLogin); 
router.post('/logout', handleLogout);
router.get('/register', renderRegisterform);
router.post('/register', avatarsUpload.single('avatar'), resizeAvatar,handleRegister);
export {router as authRouter};