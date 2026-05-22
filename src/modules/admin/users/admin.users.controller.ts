import { Request, Response } from "express";
import { UserService } from "../../user/user.service";
import { register } from "../../auth/auth.service";

const userService = new UserService();
export const renderAllUsers = async(req: Request, res: Response) => {
    const {error} = req.query;
    const users = await userService.findAll(true);
    
    // console.log(users);
    res.render('admin/users/userList.html', {
        users,
        error
    });
}

export const rederCreateUserForm = async(req: Request, res: Response) => {
    res.render('admin/users/userCreate.html');
}

export const handleCreateUser = async(req: Request, res: Response) => {
    // console.log("handleCreateUser");
     const {name, username, password, ConfirmPassword} = req.body;
     try {
        const user = await register(name, null, username, password, ConfirmPassword);
        res.redirect('/admin/users');
     } catch (error) {
          res.render('admin/users/userCreate.html', {
            error: error
          });
     }
}

export const rederUpdateUserForm = async(req: Request, res: Response) => {

    const { id } = req.params;
    if(Array.isArray(id)){
        throw new Error('Error');
    }
    const thisUser = await userService.findOne(id, false);
    
   res.render('admin/users/userUpdate.html', {
    thisUser,
   });
}

export const handleUpdateUser = async(req: Request, res: Response) => {
    const {id} = req.params;
    const {name} = req.body;
    if(Array.isArray(id)){
        throw new Error(`Error`);
    }
    await userService.update(id, {name:name,})
    res.redirect('/admin/users');
}

export const handleDelete = async(req: Request, res: Response) => {
    const {id} = req.params;
    if(Array.isArray(id)){
        throw new Error(`ERROR`);
    }
    let error = "";
    if(req.session.user!.id == id){
        error = "Can not delete yourselft";
        return  res.redirect(`/admin/users?error=${error}`);
    }
    await userService.delete(id);
    return res.redirect(`/admin/users`);
}