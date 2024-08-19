import { MongoAdepter } from '@/adapter/MongoDB';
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
  await runMiddleware(req, res, authToken(["admin"]));  
  switch (req.method) {
    case 'GET': // Index (List)
      try {
        const mongoAdepter= new MongoAdepter();
        let conn =mongoAdepter.conn();
        const stream = await conn?.model(Model.modelName,Model.schema).find();
        mongoAdepter.disconnect()
        //const tickets = await TicketModel.find();
        res.status(200).json(stream);
      } catch (error:any) {
        res.status(500).json({ message: error?.message });
      }
      break;

    case 'POST': // Create
      try {
        const mongoAdepter= new MongoAdepter();
        let conn =mongoAdepter.conn();
        const stream = await Model.create(req.body);
        mongoAdepter.disconnect()
        res.status(201).json(stream);
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;

    default:
      res.status(405).json({ message: 'Method not allowed' });
      break;
  }
}
