import { AdminShipmentService } from "./admin-shipment.service";
import { Request, Response } from "express";




const adminShipmentService = new AdminShipmentService();

export const renderShipmentList = async(req: Request, res: Response) => {
    try {
        const shipments = await adminShipmentService.findAll();
        res.render('admin/shipment/list.html', {shipments});
    } catch (error) {
        req.flash('danger', 'Error loading shipments');
        res.redirect('/admin');
    }
};


export const handleUpdateShipment = async(req: Request, res: Response) => {
    try {
        const shipmentId = req.params.id as string;
        const { status, trackingNumber } = req.body;

        await adminShipmentService.update(
            shipmentId,
            status as "PREPARING" | "SHIPPED" | "DELIVERD",
            trackingNumber
        );


        req.flash('success', 'Shipment updated');
        res.redirect('/shipment');
    } catch (error: any) {
        req.flash('danger', error.message || 'Update failed');
        res.redirect('/shipment');
    }
};