import { Router } from "express";
import { renderHome } from "./home.controller";


const router = Router();
router.get('/',renderHome); //เชื่อมไปหน้า homepage.html

export {router as homeRouter};  //เอา homeRouter ไปใช้ที่อื่น