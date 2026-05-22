import { ProductService } from "./product.service";
import { Request, Response } from "express";


const productService = new ProductService();


// แสดงสินค้าทั้งหมด
export const showProducts = async(req: Request, res: Response) => {
    try {
        const products = await productService.findAll();
        res.render('web/product/list.html', {products});
    } catch (error) {
        req.flash('danger', 'Error loading products');
        res.redirect('/');
    }
};


// แสดงรายละเอียดสินค้า
export const showProductDetail = async(req: Request, res: Response) => {
    try {
        const productId  = req.params.productId as string;
        const product = await productService.findById(productId);

        if(!product){
            req.flash('danger', 'Product not found');
            res.redirect('/products');
            return;
        }

        res.render('web/product/detail.html', {product});
    } catch (error) {
        req.flash('danger', 'Error loading product');
        res.redirect('/products');
    }
};