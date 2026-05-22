import { prisma } from "../../../lib/prisma";
import { ShipmentService } from "../../shipment/shipment.service";


const shipmentService = new ShipmentService();
export class AdminShipmentService {

    // แสดงรายการจัดส่งทั้งหมด
    public async findAll(){
        return shipmentService.findAll();
    }
    

    // update + number delivery
    public async update(
        shipmentId: string,
        status: "PREPARING" | "SHIPPED" | "DELIVERD",
        trackingNumber?: string
    ){
        //ตรวจสอบก่อนอัปเดต
        const shipment = await prisma.shipment.findUnique({
            where: { id: shipmentId },
        });

        if(!shipment){
            throw new Error("shipment not found");
        }

        return shipmentService.update(shipmentId, status, trackingNumber);

    }
}