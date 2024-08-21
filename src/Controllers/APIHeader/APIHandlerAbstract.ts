import { NextApiRequest, NextApiResponse } from 'next';

export abstract class APIHandlerAbstract {
  protected abstract get(req: NextApiRequest, res: NextApiResponse): Promise<void>;
  protected abstract post(req: NextApiRequest, res: NextApiResponse): Promise<void>;
  protected abstract put(req: NextApiRequest, res: NextApiResponse): Promise<void>;
  protected abstract patch(req: NextApiRequest, res: NextApiResponse): Promise<void>;
  protected abstract delete(req: NextApiRequest, res: NextApiResponse): Promise<void>;
  protected abstract handle(req: NextApiRequest, res: NextApiResponse): Promise<void>;
}
