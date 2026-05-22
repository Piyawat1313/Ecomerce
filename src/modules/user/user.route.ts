import { Router } from "express";
import { handleChangePassword, handleDeleteMe, handleUpdateMe, renderChangePasswordForm, renderResetPasswordForm, renderUpdateMeForm } from "./user.controller";
import { avatarsUpload, resizeAvatar } from "./user.uploads";

const router = Router();
router.get('/me', renderUpdateMeForm);
router.post('/me',avatarsUpload.single('avatar'), resizeAvatar,  handleUpdateMe);

router.get('/me/change-password', renderChangePasswordForm);

router.post('/me/change-password', handleChangePassword);


router.post('/me/delete', handleDeleteMe);

// user side
// router.get('/me/reset-password', renderResetPasswordForm);
// router.post('/me/reset-password',handleResetPassword);

export {router as userRouter };