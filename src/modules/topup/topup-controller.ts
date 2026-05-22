import { Request, Response } from "express"
import { TopupService } from "./topup-Service";

const topupService = new TopupService();


export const renderListTopup = async (req: Request, res:Response) =>{
    
    const ownerId = req.session.user!.id;
    const topupList = await topupService.findAll(ownerId);
    res.render('web/topup/topupList.html', {topupList});
}


export const renderCreateTopupForm = async(req: Request, res: Response) => {
    res.render('web/topup/topupCreate.html');
};


export const handleCreateTopup = async(req:Request, res: Response) => {

    if(!req.session.user){
        req.flash('danger', 'Please Login');
        res.render('web/topup/topupCreate.html', {error: "Please Login"});
        return;
    }

    if(!req.file){
        req.flash('danger', 'File is required (image)');
       res.render('web/topup/topupCreate.html', {error: "File is required (image)"});
       return;
    }

    if(!req.body.price){
        req.flash('danger', 'price requires (float)');
        res.render('web/topup/topupCreate.html', {error: "Not a Number"});
        return;
    }

    const ownerId = req.session.user!.id;
    const price = Number(req.body['price']);
    const image = req.file!.filename;

    const topup = await topupService.create(ownerId, price, image);
    req.flash('success', 'Created top-up request successfully');

    res.redirect('/topup');
}


// export const renderTopupList = async(req: Request, res: Response) => {
//     const topupList = await topupService.findAll();
//     res.render('admin/topup/list.html');
// };


// export const approveTopup = async(req: Request, res: Response) => {
//     const topupId = req.params.topupId as string;

//     const topup = await topupService.approve(topupId);

//     // TODO add money to user

//     req.flash('success', 'Topup approved successfully');
//     res.redirect('/admin/topup');
// };


// export const rejectTopup = async(req: Request, res: Response) => {
//     const topupId = req.params.topupId as string;
//     await topupService.reject(topupId);

//     req.flash('danger', 'Topup rejected');
//     res.redirect('/admin/topup');
// }