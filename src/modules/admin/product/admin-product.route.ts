import { Router } from "express";
import { handleCreate, handleDelete, handleUpdate, renderCreateForm, renderProductList, renderUpdateForm } from "./admin-product.controller";
import { productUpload } from "./admin-product.upload";





const router = Router();

router.get('/', renderProductList);

router.get('/create', renderCreateForm);
router.post('/create', productUpload.single("image"), handleCreate);

router.get('/:id/update', renderUpdateForm);
router.post('/:id/update', productUpload.single("image"), handleUpdate);

router.post('/:id/delete', handleDelete);

export { router as adminProductRouter};