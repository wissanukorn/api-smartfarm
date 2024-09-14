import { NextApiRequest, NextApiResponse } from 'next';
import NextCors from 'nextjs-cors';
import { authToken, runMiddleware } from '@/lib/middleware';

import config from '@/config';
import LineService from '@/Controllers/Service/Line.service';

const  setupCors =async(req: NextApiRequest, res: NextApiResponse)=> {
    await NextCors(req, res, {
      methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
      origin: '*',
      optionsSuccessStatus: 200,
    });
  }

const  authenticate=async (req: NextApiRequest, res: NextApiResponse) =>{
    await runMiddleware(req, res, authToken(config.appId,["Admin"]));
  }

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  
    await setupCors(req, res);
    await authenticate(req, res);
    switch (req.method) {
        
        case 'POST':
            await post(req,res);
            return;
        default:
          res.status(405).json({ message: 'Method not allowed' });
      }


}

 const post =async (req: NextApiRequest, res: NextApiResponse) =>{
    let ret = await LineService.sendLineNotify(req.body);
    res.json(ret);
  }

  