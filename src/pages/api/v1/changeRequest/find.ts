import { FindAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  ChangeRequestModel as Model } from '@/Models/MongoDB'; // Dynamically import the model

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const findAPIHandler = new FindAPIHandler("ChangeRequest");
  await findAPIHandler.handle(req, res);
}
