import { text } from "node:stream/consumers";
import { prisma } from "../../lib/prisma";
import { hashPassword, verifyPassword } from "../../utils/hash.util";
import { validatePasswordPolicy } from "../../utils/password.util";

export class UserService {
  public async findOne(id: string, include_auth: boolean = false) {
    const user = await prisma.user.findUnique({
      where: { id: id },
      include: {
        basicAuth: include_auth,
      },
    });

    if (!user || user.isDeleted) {
      const error: any = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }
    return user;
  }
  public async update(id: string, data: any) {
    try {
      const user = await prisma.user.update({
        where: { id: id },
        data: data,
      });
      return user;
    } catch (error: any) {
      if (error.code === "P2025") {
        const err: any = new Error("User not found");
        err.statusCode = 404;
        throw err;
      }
      throw error;
    }
  }
  // methodเปลี่ยน password
  public async changePassword(
    id: string,
    Password: string,
    newPassword: string,
    confirmPassword: string,
  ) {
    //newpasspord ไม่ตรงกับ confirmPassword
    if (newPassword !== confirmPassword) {
      const error: any = new Error(
        "password and Confirmpassword must be the same",
      );
      error.statusCode = 400;
      throw error;
    }

    validatePasswordPolicy(newPassword);

    //password ผิด
    const user = await this.findOne(id, true);
    if (!(await verifyPassword(Password, user.basicAuth!.passwordHash))) {
      const error: any = new Error("Invalid password");
      error.statusCode = 401;
      throw error;
    }
    await prisma.user.update({
      where: { id: user.id },
      data: {
        basicAuth: {
          update: { passwordHash: await hashPassword(newPassword) },
        },
      },
    });
  }

  // method delete user
  public async delete(id: string){
    const timestamp = Date.now();   //กำหนดเวลาลบ
    await prisma.$transaction(async(tx) => {
        const user = await tx.user.findUnique({where: {id: id} });
        // เช็คว่า user มีข้อมูลหรือไม่
        if(!user){
            const error: any = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        // update เวลาที่ลบไปล่าสุด
        await tx.user.update({
            where: {id: id},
            data: {
                isDeleted: true,
                username: `${user.username}__delete__${timestamp}`
            }
        })
    });
  }

  //method เรียกดู user ทั้งหมด
  public async findAll(include_isDeleted: boolean = false){
    const users = await prisma.user.findMany({
      orderBy: {creteAt: 'asc'},  //เรียงข้อมูลจากการสมัครก่อน
      where: include_isDeleted ? {} : {isDeleted: false},   //เอาข้อมูลที่ยังไม่ได้ลบ 
    });

    // ใช้map ในการเช็คว่า user โดนลบไปหรือยัง
    return users.map((user) => {
      
      if(user.isDeleted){
        return {
          ...user,
          username: this.extractOriginalUsername(user.username),
        }
      }

        return user;
    })
  }

  // method ตัด __ ออก แสดงแค่ username
  private extractOriginalUsername(username: string){
      return username.split("__").shift() || username;
    
  }


  // reset Password
  // public async resetPasswordByAdmin(userId: string){
  // //check user True or false 
  //   const user = await this.findOne(userId, true);
  //   if(!user.basicAuth){
  //     const error: any = new Error("User has not Password");
  //     error.statusCode = 400;
  //     throw error;
  //   }

  //   // สร้างรหัสแบบสุ่ม 6 - 8 ตัวอักษร
  //   const tempPassword = Math.random().toString(36).substring(2, 10);

  //   // กำหนดวันหมดอายุ 24 ชั่วโมง
  //   const expiryTime = new Date();
  //   expiryTime.setHours(expiryTime.getHours() + 24);


  //   // บันทึกลงฐานข้อมูล
  //   await prisma.user.update({
  //     where: {id: userId},
  //     data: {
  //       basicAuth: {
  //           update: {
  //             tempPassword: await hashPassword(tempPassword),
  //             tempPasswordExpiry: expiryTime,
  //           },
  //       },
  //     },
  //   });

  //   // ส่งคืนรหัสผ่านชั่วคราว
  //   return {
  //     tempPassword, //รหัสชั่วคราวที่ให้ Admin ส่งไปหา user
  //     expiryTime,
  //   };
  // }


  // // ยืนยันรหัสผ่านชั่วคราวและเปลี่ยนรหัสผ่าน
  // public async verifyTempPasswordAndUpdate(userId: string, tempPassword: string, newPassword: string, confirmPassword: string){
  //   // check password
  //   if(newPassword !== confirmPassword){
  //     const error: any = new Error("Password and confirmPassword must be the same");
  //     error.statusCode = 401;
  //     throw error;
  //   }

  //   //ดึงข้อมูล User
  //   const user = await this.findOne(userId, true);

  //   // เช็ครหัสชั่วครวว่าหมดอายุหรือไม่
  //   const isValidTemp = await verifyPassword(tempPassword, user.basicAuth!.tempPassword!);
  //   if(!isValidTemp){
  //     const error: any = new Error("Invalid temporary password");
  //     error.statusCode = 401;
  //     throw error;
  //   }

  //   // update new Password + delete tempPassword
  //   await prisma.user.update({
  //     where: {id: userId},
  //     data: {
  //       basicAuth: {
  //         update: {
  //           passwordHash: await hashPassword(newPassword),
  //           tempPassword: null,
  //           tempPasswordExpiry: null,
  //         },
  //       },
  //     },
  //   });
  // } 

}
