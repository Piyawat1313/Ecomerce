import { Router } from "express";
import { requireAdmin } from "../../../middlewares/auth.middleware";
import { handleUpdateShipment, renderShipmentList } from "./admin-shipment.controller";




const router = Router();

// รายการทั้งหมด
router.get('/', requireAdmin, renderShipmentList);

// อัปเดต shipment หนึ่งรายการ
router.post('/:id/update', requireAdmin, handleUpdateShipment);

export { router as adminShipmentRouter};
