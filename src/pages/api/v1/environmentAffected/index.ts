import { IndexAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  EnvironmentAffectedModel as Model } from '@/Models/MongoDB'; // Dynamically import the model

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const indexAPIHandler = new IndexAPIHandler("EnvironmentAffected");
  await indexAPIHandler.handle(req, res);
}
