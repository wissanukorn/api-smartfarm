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




export default {
 
}