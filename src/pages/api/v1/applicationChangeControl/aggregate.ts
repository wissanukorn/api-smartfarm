
import { AggregateApiHeader } from '@/Controllers/APIHeader/AggregateApiHeader';
import { NextApiRequest, NextApiResponse } from 'next';
 
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  
  const findAPIHandler = new AggregateApiHeader ('ApplicationChangeControl');
  await findAPIHandler.handle(req, res);
}
