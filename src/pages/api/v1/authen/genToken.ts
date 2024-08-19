import { MongoAdepter } from '@/adapter/MongoDB';
import { genToken } from '@/Controllers/Auth';
import { authToken, runMiddleware } from '@/lib/middleware';

import { TicketModel as Model } from '@/Models/MongoDB';
import { NextApiRequest, NextApiResponse } from 'next';
import NextCors from 'nextjs-cors';
//import connectDB from '../../../config/db';
//import TicketModel from '../../../models/Ticket';


export default async function handler(req: NextApiRequest, res: NextApiResponse) {

  
  
  await NextCors(req, res, {
    // Options
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
    origin: '*',
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
  });
  switch (req.method) {
   
    case 'POST': // Create
      try {
        const tokenLogin = req.headers.authorization?.split(' ')[1]||""; 
        const token = genToken(tokenLogin) 
      
        res.status(201).json(token);
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;

    default:
      res.status(405).json({ message: 'Method not allowed' });
      break;
  }
}
