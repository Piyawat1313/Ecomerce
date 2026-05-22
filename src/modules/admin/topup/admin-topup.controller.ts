import { AdminTopupService } from "./admin-topup.service";
import { Request, Response } from 'express';



const adminTopupService = new AdminTopupService();


// print topup for await approve
export const renderTopupList = async(req: Request, res: Response) => {
    try {
        const topupList = await adminTopupService.findPending();
        res.render('admin/topup/list.html', {topupList});
    } catch (error) {
        req.flash('danger', 'Error loading topup list');
        res.redirect('/admin');
    }
};


// approve topup
export const approveTopup = async(req: Request, res: Response) => {
    try {
        const topupId = req.params.topupId as string;
        await adminTopupService.approve(topupId);
        req.flash('success', '✓ Topup approve and money added to user wallet');
        res.redirect('/admin/topup');

    } catch (error) {
        req.flash('danger', 'Error approving topup: ' + error);
        res.redirect('/admin/topup');
    }
};


// reject topup
export const rejectTopup = async(req: Request, res: Response) => {
    try {
        const topupId = req.params.topupId as string;
        await adminTopupService.reject(topupId);
        req.flash('danger', '✕ topup rejected');
        res.redirect('/admin/topup');
    } catch (error) {
        req.flash('danger', 'Error rejecting topup: ' + error);
        res.redirect('/admin/topup');
    }
}