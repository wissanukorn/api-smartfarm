import { IndexAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const indexAPIHandler = new IndexAPIHandler("ChangeFallback");
  await indexAPIHandler.handle(req, res);
}
