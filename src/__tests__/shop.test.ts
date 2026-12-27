import { prisma } from "../lib/prisma";
import { CartService } from "../modules/cart/cart.service";
import { OrderService } from "../modules/order/order.service";
import { AdminTopupService } from "../modules/admin/topup/admin-topup.service";


const cart = new CartService();
const orders = new OrderService();
const topups = new AdminTopupService();


const createUser = (wallet: number) => 
    prisma.user.create({
        data: {username: crypto.randomUUID(), name: "Test", wallet},
    });

const createProduct = (stock: number) => 
    prisma.product.create({
        data: {
            name: "Test product",
            price: 100,
            stock,
            category: {create: {name: crypto.randomUUID() } },
        },
    });



const createTopup = (ownerId: string) => 
    prisma.topup.create({ data: {ownerId, price: 500, image: "slip.jpg"}});


const getWallet = async (id: string) => (await prisma.user.findUniqueOrThrow({where: {id} })).wallet;


const getStock = async (id: string) => (await prisma.product.findUniqueOrThrow({where: {id} })).stock;


const countSuccess = async (jobs: Promise<unknown>[]) => (await Promise.allSettled(jobs)).filter((r) => r.status === "fulfilled").length


afterAll(() => prisma.$disconnect());

// -------------- ทดสอบระบบ ---------------- 

test("ไม่รับจำนวนสินค้าติดลบ", async () => {
    const user = await createUser(0)
    const product = await createProduct(5)

    await expect(cart.addItem(user.id, product.id, -10)).rejects.toThrow(
        "Quantity must be at least 1",
    );
});


test("5 คนแย่งของชิ้นสุดท้าย ซื้อได้คนเดียว", async () => {
    const product = await createProduct(1);
    const users = await Promise.all([1,2,3,4,5].map(() => createUser(1000)));
    for (const user of users) await cart.addItem(user.id, product.id, 1);


    const success = await countSuccess(users.map((u) => orders.placeOrder(u.id)));

    expect(success).toBe(1);
    expect(await getStock(product.id)).toBe(0);
});



test("กดสั่งซื้อซ้ำ หักเงินครั้งเดียว", async () => {
    const user = await createUser(1000);
    const product = await createProduct(50);
    await cart.addItem(user.id, product.id, 1);

    const success = await countSuccess([1,2,3].map(() => orders.placeOrder(user.id)));

    expect(success).toBe(1);
    expect(await getWallet(user.id)).toBe(900);
});


test("กดอนุมัติซ้ำ ได้เงินครั้งเดียว", async () => {
    const user = await createUser(0);
    const topup = await createTopup(user.id);

    const success = await countSuccess([1,2,3].map(() => topups.approve(topup.id)));

    expect(success).toBe(1);
    expect(await getWallet(user.id)).toBe(500);

});



test("ปฎิเสธแล้ว อนุมัติไม่ได้ และเงินไม่เข้า", async () => {
    const user = await createUser(0);
    const topup = await createTopup(user.id);

    const result = await topups.reject(topup.id);

    expect(result?.status).toBe("REJECT");
    await expect(topups.approve(topup.id)).rejects.toThrow("already processed");
    expect(await getWallet(user.id)).toBe(0);
});


test("เงินไม่พอ ต้องซื้อไม่ได้และสต๊อกไม่ลด", async () => {
    // Arrange
    const user = await createUser(50);
    const product = await createProduct(5);
    await cart.addItem(user.id, product.id, 1);

    await expect(orders.placeOrder(user.id)).rejects.toThrow(
        "Insufficient balance",
    );
    expect(await getStock(product.id)).toBe(5);
    expect(await getWallet(user.id)).toBe(50);
});



test("ตะกร้าว่าง ต้องสั่งซื้อไม่ได้", async () => {
    const user = await createUser(50);

    await expect(orders.placeOrder(user.id)).rejects.toThrow(
        "Cart is empty",
    )

});