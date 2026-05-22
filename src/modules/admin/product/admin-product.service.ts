import { ProductService } from "../../product/product.service";

import { prisma } from "../../../lib/prisma";




const productService = new ProductService();


export class AdminProductService{
    public findAll(){
        return productService.findAll();
    }

    public findById(id: string){
        return productService.findById(id);
    }

    public findCategories(){
        return prisma.category.findMany({orderBy: { name: 'asc'}});
    }

    public create(
        name: string,
        price: number,
        stock: number,
        categoryId: any,
        image: string | undefined,
        description: any
    ){
        return productService.create(name, price, stock, categoryId, image, description);
    }

    public update(id: string, data: any){
        return productService.update(id, data);
    }

    public delete(id: string){
        return productService.delete(id); 
    }
}