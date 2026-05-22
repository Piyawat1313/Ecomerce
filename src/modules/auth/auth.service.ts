import { prisma } from "../../lib/prisma";
import { hashPassword, verifyPassword } from "../../utils/hash.util";
import { validatePasswordPolicy } from "../../utils/password.util";



export const login = async(username : string, password: string) =>{
    //ดึง user ก่อน
    const user = await prisma.user.findUnique({
        where: {username: username},
        include: {
            basicAuth: true,
        },
    });
    if(!user || user.isDeleted || !user.basicAuth){
        const error: any = new Error(`Invalid username or password`);
        error.statusCode = 401;
        throw error;
    }

    //check password 
    const isMatch = await verifyPassword(password, user.basicAuth.passwordHash);
    if(!isMatch){
        const error: any = new Error(`Invalid username or password`);   //declear error
        error.statusCode = 401;     //define statusCode at 401
        throw error;    //โยน error
    }

    //TODO: save to session
    return {
        id: user.id,
        username: username,
        isAdmin: user.isAdmin,
    };

};

//TODO: register
export const register = async(name: string, avatarPath: string | null,username: string, password: string, ConfirmPassword: string) => {
    if(password !== ConfirmPassword){
        const error: any = new Error(`Password and Confirm Password must be the same`);
        error.statusCode = 400;
        throw error;
    }

    validatePasswordPolicy(password);

    const dupUser = await prisma.user.findUnique({
        where: {username: username},
    });
    if(dupUser){
        const error: any = new Error(`Username already exists`);
        error.statusCode = 400;
        throw error;
    }

    const user = await prisma.user.create({
        data:{
            username: username, 
            name: name,
            avatar: avatarPath,
            basicAuth: {
                create: {
                    passwordHash: await hashPassword(password),
                },
            },
        },
    });
    return user;
}