import jwt from "jsonwebtoken"
import { NextApiRequest, NextApiResponse } from "next";
import { decrypt } from "../../lib/Auth";
import { IUser } from "../../Models/Interface/IUser";

export const getAuth = (token: string) => {
    try {
        let ret = JSON.parse(decrypt(token))
        return ret as IUser

    } catch (e) {
        console.log(e);
    }
    return null;
}

export const verifyToken =(token: string) => {
    //console.log("authArray ", authArray );
    if (!token) {
        return ({ status: 'error', error: 'Token is empty' })
    }

    // try {
    //     let ret = await jwt.verify(token, NEXT_PUBLIC_Secret)
    //     return ({ status: 'success', error: '' })
    // } catch (error) {
    //     return ({ status: 'error', error: 'unknown' })
    // }


    jwt.verify(token, NEXT_PUBLIC_Secret, (error: any, data: any) => {
        if (error) {
            return ({ status: 'error', error })
        }


    })


    return ({ status: 'success', error: '' })

}

const NEXT_PUBLIC_Secret = process.env.NEXT_PUBLIC_Secret || "undefined"
export const authToken = (req:NextApiRequest,res:NextApiResponse,next:any) =>{
    const authHeder = req.headers["authorization"]||""
    //console.log("authHeder ", authHeder);
    const authArray = authHeder.split(" ");
    let token = authArray[1];
    
    //console.log("authArray ", authArray );
    if(!token){
        res.send({status:'error',error:'Token is empty'})
    }
    
    jwt.verify(token,NEXT_PUBLIC_Secret,(error:any,data:any)=>{
        if(error){
            res.send({status:'error',error})
        }
        return next()
    })
}
export default {
    getAuth,
    authToken
}