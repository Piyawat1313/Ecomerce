import { prisma } from "../../lib/prisma";




export class WalletService{

    // ดูยอดเงินปัจจุบัน
    public async getBalance(userId: string){
        const user = await prisma.user.findUnique({
            where: {id: userId},
            select: {wallet: true}
        });
        return user?.wallet || 0;
    }

    // ประวัติธุรกรรม
    public async getTransactionHistory(userId: string){
        const transactions = await prisma.transaction.findMany({
            where: {userId},
            orderBy: {createAt: 'desc'}
        });
        return transactions;
    }

    // เพิ่มเงิน approve topup
    public async addMoney(userId: string, amount: number, description: string){
        //add money in wallet
        await prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: {id: userId},
                data: {
                    wallet: {
                        increment: amount
                    }
                }
            });


            // บันทึกธุรกรรม
            await tx.transaction.create({
                data: {
                    userId,
                    type: 'TOPUP',
                    amount,
                    description
                }
            });
        });
        

        
    }


    // ลดเงินเมื่อซื้อสินค้า
    public async deductMoney(userId: string, amount: number, description: string){

        await prisma.$transaction(async (tx) => {
            const user = await tx.user.findUnique({
                where: {id: userId},
                select: {wallet: true}
            });
    
            if(!user || user.wallet < amount){
                throw new Error('Insufficient balance');
            }
    
            // ลดเงินใน wallet
            await tx.user.update({
                where: {id: userId},
                data: {
                    wallet: {
                        decrement: amount
                    }
                }
            });
    
    
            // บันทึกธุรกรรม
            await tx.transaction.create({
                data: {
                    userId,
                    type: 'PURCHASE',
                    amount,
                    description
                }
            });
        });


        
    }
}