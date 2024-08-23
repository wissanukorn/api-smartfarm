import jwt from "jsonwebtoken"
import { NextApiRequest, NextApiResponse } from "next";
import Encrypt, { decrypt } from "../../lib/Encrypt";
import { IUser } from "../../Models/Interface/IUser";
import fs from 'fs';
import path from 'path';
import config from "@/config";
import { IRule } from "@/Models/Interface/IRule";
import { InitialRouterStateParameters } from "next/dist/client/components/router-reducer/create-initial-router-state";
const privateKeyPath = path.join(process.cwd(), 'keys', 'private.key');

// Load the keys
const privateKey = fs.readFileSync(privateKeyPath, 'utf8');

//const publicKey = fs.readFileSync(path.join(__dirname, 'public.key'), 'utf8');



// กำหนดตัวเลือกสำหรับโทเค็น
const signOptions: jwt.SignOptions = {
    algorithm: 'RS256',
    expiresIn: '4h', // โทเค็นจะหมดอายุใน 1 ชั่วโมง
};



export const genToken = (tokenLogin: string) => {
    // กำหนดข้อมูล payload สำหรับโทเค็น

    let token = ""
    try {


        let userLogin: IRule = JSON.parse(Encrypt.decrypt(tokenLogin));
        const user = config.users.find(item => item.user == userLogin.user);
        const useRule = JSON.parse(Encrypt.decrypt(user?.token)) as IRule
        if (userLogin?.appId == config.appId
            && user?.user == userLogin?.user
            && useRule?.pass == userLogin?.pass) {


            const payload = {
                user: userLogin?.user,
                rule: useRule?.rule,
            };
            token = jwt.sign(payload, privateKey, signOptions);
        }
    } catch (error) {
        return token
    }
    return token

}


export default {
    genToken
}