import { FindAPIHandler } from '@/Controllers/APIHeader';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const findAPIHandler = new FindAPIHandler("ApplicationRequirementCategory");
  await findAPIHandler.handle(req, res);
}
