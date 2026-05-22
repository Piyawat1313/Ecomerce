import { Router } from "express";
import { handleCreateTopup, renderCreateTopupForm, renderListTopup } from "./topup-controller";
import { topupUpload } from "./topup.upload";



const router = Router();

router.get('/', renderListTopup);
router.get("/create", renderCreateTopupForm);
router.post("/create", topupUpload.single('image'), handleCreateTopup);



export {router as topupRouter};