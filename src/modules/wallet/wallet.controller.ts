import { WalletService } from "./wallet.service";
import { Request, Response } from "express";



const walletService = new WalletService();


// แสดงหน้า wallet ของ user
export const showWallet = async(req: Request, res: Response) => {
    try {
        const userId = req.session.user!.id;

        const balance = await walletService.getBalance(userId);
        const transactions = await walletService.getTransactionHistory(userId);

        res.render('web/wallet/wallet.html', {balance, transactions});
    } catch (error) {
        req.flash('danger', 'Error loading wallet');
        res.redirect('/');
    }
};