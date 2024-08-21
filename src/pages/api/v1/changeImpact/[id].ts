import { IdAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const idAPIHandler = new IdAPIHandler("ChangeImpact");
  await idAPIHandler.handle(req, res);
}