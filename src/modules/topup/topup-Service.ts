import { TopupStatus } from "../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";



export class TopupService{
    //create
    public async create(ownerId: string, price: number, image: string){
        const topup = await prisma.topup.create({
            data: {
                ownerId,
                price,
                image
            },
        });
        return topup
    }




    //read, List

    public async findAll(ownerId?: string){

        const topupList = await prisma.topup.findMany({
            where: ownerId ? {ownerId} : {},
            orderBy: {createAt: 'desc'},
        });
        return topupList.map((item) => {
            return {
                ...item,
                createAt: item.createAt.toLocaleString("en-En", {
                    timeZone: "Asia/Bangkok",
                    hour: 'numeric',
                    minute: 'numeric',
                    second: 'numeric',
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                }),
            }
        })
    }


    //change status || reject
    // public async updateStatus(topupId: string, status: TopupStatus){
    //     const topup = await prisma.topup.update({
    //         where: { id: topupId},
    //         data: {status}
    //     });
    //     return topup;
    // }

    // public async approve(topupId: string){
    //     return this.updateStatus(topupId, 'APPROVED');
    // }

    // public async reject(topupId: string){
    //     return this.updateStatus(topupId, 'REJECT');
    // }

    // public async findById(topupId: string){
    //     return prisma.topup.findUnique({
    //         where: {id: topupId},
    //         include: {ownner: true}
    //     });
    // }
}
