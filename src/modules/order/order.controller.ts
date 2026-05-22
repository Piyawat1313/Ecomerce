import { Request, Response } from "express"
import { CartService } from "../cart/cart.service";
import { WalletService } from "../wallet/wallet.service";
import { OrderService } from "./order.service";


const cartService = new CartService();
const walletService = new WalletService();
const orderService = new OrderService();

export const showCheckout = async(req: Request, res: Response) => {
    const userId = req.session.user!.id;
    const cart = await cartService.getCart(userId);
    const total = await cartService.getCartTotal(userId);
    const balance = await walletService.getBalance(userId);

    if(!cart?.items?.length){
        req.flash('danger', 'Cart is empty');
        return res.redirect('/cart');
    }

    res.render('web/order/checkout.html', {cart , total , balance});
};


export const placeOrder = async(req: Request, res: Response) => {
    try {
        const userId = req.session.user!.id;
        const order = await orderService.placeOrder(userId);
        
        req.flash('success', 'Order placed successfully');
        
        return res.redirect(`/order/${order.id}`); 
    } catch (error: any) {
        req.flash('danger', error.message);
        return res.redirect('/order/checkout');
    }
};


export const showOrderDetail = async(req: Request, res: Response) => {
    const userId = req.session.user!.id;
    const orderId = req.params.orderId as string;

    const order = await orderService.findById(userId, orderId);

    if(!order){
        req.flash('danger', 'Order not found');
        return res.redirect('/cart');
    }

    res.render('web/order/success.html', {order});
}

export const showMyOrders = async(req: Request, res: Response) => {
    const userId = req.session.user!.id;
    const orders = await orderService.findMyOrders(userId);
    res.render('web/order/list.html', { orders });
}