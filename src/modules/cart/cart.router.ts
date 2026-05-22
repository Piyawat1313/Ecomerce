import { Router } from "express";
import { requireAuthen } from "../../middlewares/auth.middleware";
import { addToCart, removeFromCart, showCart, updateCart } from "./cart.controller";



const router = Router();


// ดูตะกร้า
router.get('/', requireAuthen, showCart);


// API endpoints
router.post('/add', requireAuthen, addToCart);
router.put('/update', requireAuthen, updateCart);
router.delete('/remove', requireAuthen, removeFromCart);

export { router as cartRouter }; 