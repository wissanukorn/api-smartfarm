import crypto from "crypto-js"
//import { IUser } from "../../Models/Interface/IUser";

const NEXT_PUBLIC_Secret = process.env.NEXT_PUBLIC_Secret||"undefined"

export const encrypt = (data:string)=>{
    if(data==""){
        return data
    }
    let ret  = crypto.AES.encrypt(data,NEXT_PUBLIC_Secret).toString();
    return ret
}
export const decrypt = (data:any)=>{
    if(data==""){
        return data
    }
    let ret  = crypto.AES.decrypt(data,NEXT_PUBLIC_Secret).toString(crypto.enc.Utf8)
    return ret
}

export default{
    encrypt,
    decrypt
}