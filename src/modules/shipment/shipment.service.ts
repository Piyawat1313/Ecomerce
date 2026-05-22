import { prisma } from "../../lib/prisma";




export class ShipmentService {

    // ดึง shipment ตาม order
    public async findByOrderId(orderId: string){
        return prisma.shipment.findUnique({
            where: { orderId },
        });
    }

    // admin รายการทั้งหมด
    public async findAll(){
        return prisma.shipment.findMany({
            orderBy: { createAt: "desc" },
            include: {
                order: {
                    include: { user: true },
                },
            },
        });
    }


    // admin update status  + number delivery
    public async update(
        shipmentId: string, 
        status: "PREPARING" | "SHIPPED" | "DELIVERD",
        trackingNumber?: string 
    ){
        return prisma.shipment.update({
            where: { id: shipmentId },
            data: {
                status,
                trackingNumber: trackingNumber || null,
            },
        });
    }
}