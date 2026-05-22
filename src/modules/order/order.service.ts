import { prisma } from "../../lib/prisma";

export class OrderService {
  public async placeOrder(userId: string) {
    return prisma.$transaction(async (tx) => {
      //pull cart + item + product
      const cart = await tx.cart.findUnique({
        where: { userId },
        include: { items: { include: { product: true } } },
      });

      if (!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
      }

      //คำนวณยอดรวม
      const total = cart.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );

      // chaeck wallet
      const user = await tx.user.findUnique({
        where: { id: userId },
        select: { wallet: true },
      });

      if (!user || user.wallet < total) {
        throw new Error("Insufficient balance");
      }

      // check stock ทุกชิ้น + ตัด stock
      for (const item of cart.items) {
        if (item.quantity > item.product.stock) {
          throw new Error(
            `${item.product.name}: only ${item.product.stock} in stock`,
          );
        }

        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // สร้าง Order
      const order = await tx.order.create({
        data: {
          userId,
          total,
          status: "PAID",
          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              productName: item.product.name,
              price: item.price,
              quantity: item.quantity,
            })),
          },
        },
        include: { items: true },
      });


    // shipment ตอนสั่งซื้อสำเร็จ
    await tx.shipment.create({
        data: {
            orderId: order.id,
            status: 'PREPARING',
        },
    });



      // หัก wallet
      await tx.user.update({
        where: { id: userId },
        data: { wallet: { decrement: total } },
      });

      //  บันทึก Transaction
      await tx.transaction.create({
        data: {
          userId,
          type: "PURCHASE",
          amount: total,
          description: `Order #${order.id}`,
        },
      });

      // clear cart
      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      });

      return order;
    });
  }

  public async findById(userId: string, orderId: string){
    return prisma.order.findFirst({
        where: {id: orderId, userId },
        include: {
            items: true,
            shipment: true 
        },
    });
  }

  public async findMyOrders(userId: string){
    return prisma.order.findMany({
        where: { userId },
        orderBy: { createAt: 'desc' },
        include: { items: true },
    });
  }
}
