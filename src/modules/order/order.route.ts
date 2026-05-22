import { Router } from "express";
import { placeOrder, showCheckout, showMyOrders, showOrderDetail } from "./order.controller";



const router = Router();

router.get('/checkout',showCheckout);
router.post('/checkout', placeOrder);

router.get('/', showMyOrders);
router.get('/:orderId', showOrderDetail);

export {router as orderRouter};