import { FindAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  EnvironmentAffectedModel as Model } from '@/Models/MongoDB'; // Dynamically import the model

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const findAPIHandler = new FindAPIHandler("EnvironmentAffected");
  await findAPIHandler.handle(req, res);
}
