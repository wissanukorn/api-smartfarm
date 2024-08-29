import type { NextApiRequest, NextApiResponse } from 'next'
import fs from 'fs';
import path from 'path';
import config from "@/config";
import jwt, { JwtPayload } from "jsonwebtoken"


const publicKeyPath = path.join(process.cwd(), 'keys', 'public.key');

// Load the keys

const publicKey = fs.readFileSync(publicKeyPath, 'utf8');

export const runMiddleware=(
  req:NextApiRequest, 
  res:NextApiResponse, 
  fn:(req:NextApiRequest, res:NextApiResponse, next: (err?: any) => any,)=>any,)=> {

    return new Promise((resolve, reject) => {
      fn(req, res, (result) => {
        if (result instanceof Error) {
          return reject(result)
        }
  
        return resolve(result)
      })
    })
  }


  //ฟังก์ชันตรวจสอบโทเค็นและ rule
  export const authToken = (appId:string="",requiredRules: string[]) => {
      return (req: NextApiRequest, res: NextApiResponse, next: () => void) => {
        const token = req.headers.authorization?.split(' ')[1]; // สมมติว่าโทเค็นส่งมาในรูปแบบ 'Bearer <token>'
        
        if (!token) {
          return res.status(401).json({ message: 'Unauthorized: No token provided.' });
        }
    
        try {
          // ตรวจสอบโทเค็นโดยใช้ public key
          const decoded = jwt.verify(token, publicKey, { algorithms: ['RS256'] }) as JwtPayload;
    
          // ตรวจสอบว่าบทบาทของผู้ใช้ (rule) อยู่ในรายการที่กำหนดหรือไม่
          if (!requiredRules.includes(decoded.rule) || appId!=decoded.appId) {
            return res.status(403).json({ message: 'Forbidden: You do not have the required rule or application.' });
          }
    
          // ถ้าโทเค็นถูกต้องและไม่หมดอายุ
          next();
        } catch (error) {
          return res.status(401).json({ message: 'Unauthorized: Invalid or expired token.' });
        }
      };
    };