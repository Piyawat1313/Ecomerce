import {prisma} from '../../lib/prisma';


export class ProductService{

    // ดึงสินค้าทั้งหมด
    public async findAll(){
        const products = await prisma.product.findMany({
            include: {category: true},
            orderBy: {createAt: 'desc'}
        });
        return products;
    }

    // ดึงสินค้า 1 ชิ้น
    public async findById(productId: string){
        return prisma.product.findUnique({
            where: { id: productId },
            include: { category: true }
        });
    }

    // สร้างสินค้า
    public async create(name: string, price: number, stock: number, categoryId: string, image?: string, description?: string){
        return prisma.product.create({
            data: {
                name,
                price,
                stock,
                categoryId,
                image,
                description
            }
        });
    }


    // update Product
    public async update(productId: string, data: any){
        return prisma.product.update({
            where: { id: productId },
            data
        });
    }


    // remove Product
    public async delete(productId: string){
        return prisma.product.delete({
            where: { id: productId }
        });
    }
}