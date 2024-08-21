import { IndexAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  ChangeTypeModel as Model } from '@/Models/MongoDB'; // Dynamically import the model

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const indexAPIHandler = new IndexAPIHandler("ChangeType");
  await indexAPIHandler.handle(req, res);
}
