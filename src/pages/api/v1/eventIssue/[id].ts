import { IdAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  EnvironmentAffectedModel as Model } from '@/Models/MongoDB'; // Dynamically import the model
  
//import { CompanyModel as Model } from '@/Models/MongoDB';
//import { MongoAdepter } from '@/adapter/MongoDB';
//import NextCors from 'nextjs-cors';
//import { authToken, runMiddleware } from '@/lib/middleware';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const idAPIHandler = new IdAPIHandler("EnvironmentAffected");
  await idAPIHandler.handle(req, res);
}
/*
export default async function handler(req: NextApiRequest, res: NextApiResponse) {

  const mongoAdepter= new MongoAdepter();
  let conn =mongoAdepter.conn();
  const { id } = req.query;

  await NextCors(req, res, {
    // Options
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
    origin: '*',
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
  });

  //runMiddleware(req, res,authToken) 
  await runMiddleware(req, res, authToken(["Admin"]));

  switch (req.method) {
    case 'GET': // Get by ID (optional if needed)
      try {
       
        const stream = await conn?.model(Model.modelName,Model.schema).findById(id);
        mongoAdepter.disconnect()
        if (!stream) {
          return res.status(404).json({ message: 'Ticket not found' });
        }
        res.status(200).json(stream);
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;

    case 'PUT': // Update
      try {
        const stream = await conn?.model(Model.modelName,Model.schema)
        .findByIdAndUpdate(id, req.body, { new: true });
        mongoAdepter.disconnect()
        if (!stream) {
          return res.status(404).json({ message: 'Ticket not found' });
        }
        res.status(200).json(stream);
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;
      case 'PATCH': // PATCH
      try {
        const stream = await conn?.model(Model.modelName,Model.schema)
        .findByIdAndUpdate(id, req.body, { patch: true, upsert: false, new: true });
        mongoAdepter.disconnect()
        if (!stream) {
          return res.status(404).json({ message: 'Ticket not found' });
        }
        res.status(200).json(stream);
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;

    case 'DELETE': // Delete
      try {
        const stream = await conn?.model(Model.modelName,Model.schema)
        .findByIdAndDelete(id);
        mongoAdepter.disconnect()
        if (!stream) {
          return res.status(404).json({ message: 'Ticket not found' });
        }
        res.status(204).send({});
      } catch (error:any) {
        res.status(500).json({ message: error.message });
      }
      break;

    default:
      res.status(405).json({ message: 'Method not allowed' });
      break;
  }
}*/
