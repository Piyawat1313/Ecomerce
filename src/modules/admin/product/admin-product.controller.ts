import { Request, Response } from "express"
import { AdminProductService } from "./admin-product.service"



const adminProductService = new AdminProductService();

// รายการสินค้า
export const renderProductList = async(req: Request, res: Response) => {
    const products = await adminProductService.findAll();
    res.render('admin/product/productAdmin.html', { products });
};


// ฟอมสร้าง
export const renderCreateForm = async(req: Request, res: Response) => {
    const categories = await adminProductService.findCategories();
    res.render('admin/product/create.html', {categories, error: null});
};


// บันทึกการสร้าง มีรูปภาพ
export const handleCreate = async(req: Request, res: Response) => {
    const {name, description, price, stock, categoryId} = req.body;
    const image = req.file?.filename;


    try {
        await adminProductService.create(
            name,
            parseFloat(price),
            parseInt(stock),
            categoryId,
            image,
            description
        );

        req.flash('success', "Product created");
        res.redirect('/admin/products');
    } catch (error: any) {
        const categories = await adminProductService.findCategories();
        res.render('admin/product/create.html', {
            categories,
            error: error.message,
            body: req.body,
        });
    }
};



// ฟอมแก้ + บันทึกแก้
export const renderUpdateForm = async(req: Request, res: Response) => {
    const id = req.params.id as string;
    const product = await adminProductService.findById(id);
    
    if(!product){
        req.flash('danger', "Product not found");
        return res.redirect('/admin/products');
    }

    const categories = await adminProductService.findCategories();
    res.render('admin/product/update.html', {product ,categories });
};


export const handleUpdate = async(req: Request, res: Response) => {
    const id = req.params.id as string;
    const {name, description, price, stock, categoryId} = req.body;

    const data: any = {
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        categoryId,
    };

    if(req.file?.filename){
        data.image = req.file.filename;
    }


    try {
        await adminProductService.update(id, data);
        req.flash('success', "Product updated");
        res.redirect('/admin/products');
    } catch (error: any) {
        req.flash('danger', error.message);
        res.redirect(`/admin/products/${id}/update`);
    }
};


// Remove
export const handleDelete = async(req: Request, res: Response) => {
    const id = req.params.id as string;
    try {
        await adminProductService.delete(id);
        req.flash('success', "Product deleted");
    } catch (error: any) {
        req.flash('danger', error.message);
    }
    res.redirect('/admin/products');
};