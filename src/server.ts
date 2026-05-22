import path from "path";
import express  from "express";
import nunjucks from "nunjucks"
import morgan from "morgan";

import { config } from "./config";

import { logger } from "./utils/loger.util";
import { authRouter } from "./modules/auth/auth.route";
import { adminRouter } from "./modules/admin/admin.route";
import { sessionConfig } from "./lib/session";
import { requireAdmin, requireAuthen } from "./middlewares/auth.middleware";
import { homeRouter } from "./modules/home/home.route";
import { userRouter } from "./modules/user/user.route";
import { UserService } from "./modules/user/user.service";
import { topupRouter } from "./modules/topup/topup-route";
import flash from 'connect-flash'
import { info } from "console";
import { walletRouter } from "./modules/wallet/wallet.route";
import { productRouter } from "./modules/product/product.route";
import { cartRouter } from "./modules/cart/cart.router";
import { orderRouter } from "./modules/order/order.route";
import { adminShipmentRouter } from "./modules/admin/shipment/admin-shipment.route";


const app = express();


// add nunjucks
nunjucks.configure(path.resolve(__dirname, '..','views'),{
    noCache: !config.isProd,
    autoescape: true,
    express: app,
})


if (config.isProd){
    app.use(morgan('combined', {
        stream: {
            write: (message) => logger.info(message.trim()),
        },
    }));
}
else{
    app.use(morgan('dev'));
}


app.use('/public', express.static(path.resolve(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.resolve(__dirname, '..', 'uploads')));

app.use(express.urlencoded());

app.use(express.json())
app.use(sessionConfig);
app.use(flash());





//add middlewere
app.use(async(req, res, next) => {
    res.locals.currenPath = req.originalUrl;
    // เช็คว่ามี session และมี session user หรือไม่
    if(req.session && req.session.user){
        const {id} = req.session.user;
        res.locals.user = await (new UserService).findOne(id);
    }
    next();
});
app.use(async (req, res, next) => {
    res.locals.flash_msg = req.flash();
    next();
});


//add Router
app.use('/auth', authRouter);
app.use('/admin',requireAdmin, adminRouter);
app.use('/topup', requireAuthen, topupRouter);
app.use('/', homeRouter);
app.use('/users', requireAuthen, userRouter);
app.use('/wallet', requireAuthen, walletRouter);
app.use('/products', productRouter);
app.use('/cart', requireAuthen, cartRouter);
app.use('/order',requireAuthen, orderRouter);
app.use('/shipment', requireAdmin, adminShipmentRouter);


// static folder
app.use('/avtars', express.static(path.join(__dirname, 'avatars')));
app.use('/32x32', express.static(path.join(__dirname, '32x32')));




//404 notfound
app.use( (req: express.Request, res: express.Response, next: express.NextFunction) =>{
    res.status(404).send("Page not found");
});






//Error
app.use( (err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error'
    console.error(err);
    return res.status(statusCode).send(message);
});




app.listen(config.port, config.host,() => {
    console.log(`Server is Running at http://${config.host}:${config.port}`);
});
