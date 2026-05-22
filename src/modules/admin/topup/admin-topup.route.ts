import { Router } from "express";
import { requireAdmin } from "../../../middlewares/auth.middleware";
import { approveTopup, rejectTopup, renderTopupList } from "./admin-topup.controller";




const router = Router();


// list topup await approve
router.get('/',requireAdmin, renderTopupList);

// approve topup
router.post('/:topupId/approve', requireAdmin, approveTopup);

// Rejected topup
router.post('/:topupId/reject', requireAdmin, rejectTopup);

export { router as adminTopupRouter};