import { NextApiRequest, NextApiResponse } from 'next';
import { APIHandler } from './APIHandler';

export class IndexAPIHandler extends APIHandler {
  constructor(modelName:string) {
    super(modelName);
  }

  protected async get(req: NextApiRequest, res: NextApiResponse) {
    try {
      //const conn = await this.connect();
      await this.connect(); 
      let stream = await this?.model?.find();
      
      //const stream = await conn?.model(this.model.modelName, this.model.schema).find();
      this.disconnect();

      res.status(200).json(stream);
    } catch (error: any) {
      res.status(500).json({ message: error?.message });
    }
  }

  protected async post(req: NextApiRequest, res: NextApiResponse) {
    try {
      await this.connect(); 
      let stream = await this?.model?.create(req.body);
      
      this.disconnect();

      res.status(201).json(stream);
    } catch (error: any) {
      res.status(500).json({ message: error?.message });
    }
  }
}
