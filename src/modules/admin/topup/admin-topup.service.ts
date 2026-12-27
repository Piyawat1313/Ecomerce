import { prisma } from "../../../lib/prisma";
import { WalletService } from "../../wallet/wallet.service";




// const walletService = new WalletService();

export class AdminTopupService{

    public async findPending(){
        const topupList = await prisma.topup.findMany({
            where: {status: 'PENDING'},
            include: {ownner: true},
            orderBy: {createAt: 'desc'}
        });
        return topupList;
    }


    //approve เพิ่มเงินให้ user
    public async approve(topupId: string){

        return prisma.$transaction(async(tx) => {
            const topup = await tx.topup.findUnique({
            where: {id: topupId},
        });

        if(!topup) throw new Error('Topup not found');

        // สถานะต้องเป็น Pending เท่านั้น
        const claimed = await tx.topup.updateMany({
            where: {id: topupId, status: "PENDING"},
            data: {status: "APPROVED"},
        });

        if (claimed.count === 0) throw new Error("Topup already processed");


        // เพิ่มเงินให้ user 
        // await walletService.addMoney(
        //     topup.ownerId,
        //     topup.price,
        //     `Topup arrroved: ฿${topup.price}`
        // );
        await tx.user.update({
            where: { id: topup.ownerId },
            data: { wallet: {increment: topup.price} },
        });

        await tx.transaction.create({
            data: {
                userId: topup.ownerId,
                type: 'TOPUP',
                amount: topup.price,
                description: `Topup approved: ฿${topup.price}`,
            },
        });


        
        // change status is Approve
        return tx.topup.findUnique({where: {id: topupId}});
        });
    }


    // rejected topup
    public async reject(topupId: string){
        
        const topup = await prisma.topup.findUnique({
            where: {id: topupId },
        });

        if(!topup) throw new Error('Topup not found');

        const claimed = await prisma.topup.updateMany({
            where: {id: topupId, status: "PENDING"},
            data: {status: "REJECT"},
        });

        if (claimed.count === 0) throw new Error("Topup already processed");

        return prisma.topup.update({
            where: {id: topupId}
        });
    }
}