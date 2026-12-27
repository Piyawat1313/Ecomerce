import { prisma } from "../../lib/prisma";



export class CartService{
    // ดึงตระกร้าของผู้ใช้
    public async getCart(userId: string){
        return prisma.cart.findUnique({
            where: { userId },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });
    }

    // เพิ่มสินค้าเข้าตะกร้า
    public async addItem(userId: string, productId: string, quantity: number){

        if (!Number.isInteger(quantity) || quantity < 1){
            throw new Error("Quantity must be at least 1");
        }
        let cart = await prisma.cart.findUnique({
            where: { userId }
        });

        if(!cart){
            cart = await prisma.cart.create({
                data: { userId }
            });
        }

        // ดึงสินค้า
        const product = await prisma.product.findUnique({
            where: { id: productId }
        });

        if(!product){
            throw new Error("Product not found");
        }

        const existing = await prisma.cartItem.findUnique({
            where: {
                cartId_productId: { cartId: cart.id, productId },
            },
        });

        const currentQty = existing?.quantity ?? 0;
        const newQty = currentQty + quantity;

        if(newQty > product.stock){
            throw new Error(`Only ${product.stock} items in stock`);
        }

        // update or สร้าง CartItem
        return prisma.cartItem.upsert({
            where: {
                cartId_productId: {
                    cartId: cart.id,
                    productId
                }
            },
            update: {
                quantity: {
                    increment: quantity
                }
            },
            create: {
                cartId: cart.id,
                productId,
                quantity,
                price: product.price
            },
            include: { product: true }
        });
    }


    //ลบสินค้าจากตะกร้า
    public async removeItem(userId: string, cartItemId: string){
        const cart = await prisma.cart.findUnique({
            where: { userId },
            // include: { items: true }
        });

        if(!cart) throw new Error("Cart not found");

        const item = await prisma.cartItem.findFirst({
            where: {
                id: cartItemId,
                cart: { userId },
            },
        });

        if(!item) throw new Error('Item not found in your cart');

        return prisma.cartItem.delete({
            where: {id: cartItemId}
        });
    }

    // อัปเดตจำนวนสินค้า
    public async updateQuantity(userId: string, cartItemId: string, quantity: number){
        if(quantity <= 0){
            return this.removeItem(userId, cartItemId);
        }

        const item = await prisma.cartItem.findFirst({
            where: { 
                id: cartItemId,
                cart: {userId},
             },
             include: {product: true},
        });

        if(!item) throw new Error('Item not found in your cart');

        if(quantity > item.product.stock){
            throw new Error(`Only ${item.product.stock} items in stock`);
        }

        return prisma.cartItem.update({
            where: { id: cartItemId },
            data: { quantity},
            include: {product: true }
        });
    }


    // ล้างตะกร้าสินค้า
    public async clearCart(userId: string){
        return prisma.cartItem.deleteMany({
            where: {
                cart: { userId }
            }
        });
    }


    // คำนวณยอดรวม
    public async getCartTotal(userId: string){
        const cart = await this.getCart(userId);

        if(!cart)  return 0;

        return cart.items.reduce((total, item) => {
            return total + (item.price * item.quantity); 
        }, 0);
    }
}