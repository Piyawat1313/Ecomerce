import 'express-session';

//เก็บ session เอาไว้ใน user
declare module 'express-session'{
    interface SessionData{
        user:{
            id: string;
            username: string;
            isAdmin: boolean;
        }
    }
}