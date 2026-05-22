import {prisma} from '../src/lib/prisma';
import {hashPassword} from '../src/utils/hash.util'




async function main() {
    await prisma.user.upsert({
        where: {username: 'admin'},
        update: {},
        create: {
            username: 'admin',
            name: 'ADMIN',
            isAdmin: true,
            basicAuth: {
                create:{
                    passwordHash: await hashPassword('admin'),
                }
            }
        }
    });


    // สร้าง Category
    const category1 = await prisma.category.create({
        data: {
            name: "Foods",
            description: "Food and streetfood"
        }
    });


    const category2 = await prisma.category.create({
        data: {
            name: "Electronics",
            description: "Electronic devices and gadgets"
        }
    });


    // สร้าง Product
    await prisma.product.create({
        data: {
            name: "Krapao mukrob",
            description: "Is food at good",
            price: 60,
            stock: 20,
            categoryId: category1.id,
            image: "krapao.jpg"
        }
    });


    await prisma.product.create({
        data: {
            name: "iphone 14",
            description: "Latest iPhone model with great features",
            price: 25000,
            stock: 15,
            categoryId: category2.id,
            image: "iphone14.jpg"
        }
    });

    console.log("✅ Seed data created successfully");

}






 //ถ้าเป็น then ไม่ต้องทำอะไร cath คือ error 
main()
    .catch((err) =>{
        console.log(err);
        process.exit(1);
    }) 
    .finally(async () =>{
        await prisma.$disconnect();
    })



