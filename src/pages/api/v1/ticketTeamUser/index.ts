import { IndexAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';
//import {  CompanyModel as Model } from '@/Models/MongoDB'; // Dynamically import the model

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const indexAPIHandler = new IndexAPIHandler("TicketTeamUser");
  await indexAPIHandler.handle(req, res);
}
