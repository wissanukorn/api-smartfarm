import { NextApiRequest, NextApiResponse } from 'next';
import { APIHandler } from './APIHandler';

export class IdAPIHandler extends APIHandler {
  constructor(modelName: string) {
    super(modelName);
  }
  
  protected async patch(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query;
    try {
      let conn=await this.connect(); 
      let stream = await conn?.model(this.modelName).findByIdAndUpdate(id, req.body, { patch: true, upsert: false, new: true });
      //this.disconnect();

      if (!stream) {
        return res.status(404).json({ message: 'Record not found' });
      }
      res.status(200).json(stream);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
  protected async get(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query;
    try {
      let conn=await this.connect(); 
      let stream = await conn?.model(this.modelName).findById(id);
      //await conn?.model(this.model.modelName, this.model.schema)
      
      //this.disconnect();
      if (!stream) {
        return res.status(404).json({ message: 'Ticket not found' });
      }
      res.status(200).json(stream);
    } catch (error:any) {
      res.status(500).json({ message: error.message });
    }
  }
  protected async put(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query;
    try {
      let conn=await this.connect(); 
      let stream = await conn?.model(this.modelName).findByIdAndUpdate(id, req.body, { new: true,upsert: true });
      //conn?.model(this.model.modelName, this.model.schema)
       
      //this.disconnect();

      if (!stream) {
        return res.status(404).json({ message: 'Record not found' });
      }
      res.status(200).json(stream);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  protected async delete(req: NextApiRequest, res: NextApiResponse) {
    const { id } = req.query;
    try {
      let conn =await this.connect(); 
      let stream = await conn?.model(this.modelName).findByIdAndDelete(id);
      //this.disconnect();

      if (!stream) {
        return res.status(404).json({ message: 'Record not found' });
      }
      res.status(204).send({});
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
