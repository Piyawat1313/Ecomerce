import { Request, Response } from "express";
import { CartService } from "./cart.service";


const cartService = new CartService();

// show Cart
export const showCart = async (req: Request, res: Response) => {
    try {
        const userId = req.session.user?.id;
        
        if(!userId){
            res.redirect('/auth/login');
            return;
        }

        const cart = await cartService.getCart(userId);
        const total = await cartService.getCartTotal(userId);

        res.render('web/cart/cart.html', { cart, total });
    } catch (error) {
        req.flash('danger', 'Error loading cart');
        res.redirect('/');
    }
};


// add product API endpoints
export const addToCart = async (req: Request, res: Response) => {
    try {
        const userId = req.session.user?.id;
        const {productId, quantity } = req.body;

        if(!userId || !productId || !quantity){
            req.flash('danger', 'Missing required fields');
            return res.redirect(req.headers.referer || '/products');
        }


        const item = await cartService.addItem(userId, productId, parseInt(quantity));
        req.flash('success', 'Added to cart');
        return res.redirect('/cart');
    } catch (error: any) {
            req.flash('danger', error.message || 'Error adding to cart');
            return res.redirect(req.headers.referer || '/products');
    }
};


// update product count
export const updateCart = async (req: Request, res: Response) => {
    try {
        const userId = req.session.user?.id;
        const { cartItemId, quantity } = req.body;

        if(!userId || !cartItemId){
            res.status(400).json({ error: 'Missing required fields'});
            return;
        }

        await cartService.updateQuantity(userId, cartItemId, parseInt(quantity));
        const total = await cartService.getCartTotal(userId);

        res.json({ success: true, total });

    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};


// remove product
export const removeFromCart = async (req: Request, res: Response) => {
    try {
        const userId = req.session.user?.id;
        const { cartItemId } = req.body;

        if(!userId || !cartItemId){
            res.status(400).json({error: 'Missing required fields'});
            return;
        }

        await cartService.removeItem(userId, cartItemId);
        const total = await cartService.getCartTotal(userId);

        res.json({success: true, total});
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};





