import { Router } from "express";
import { showProductDetail, showProducts } from "./product.controller";



const router = Router();

// ดูสินค้าทั้งหมด
router.get('/', showProducts);

// ดูรายละเอียดสินค้า
router.get('/:productId', showProductDetail);

export {router as productRouter};