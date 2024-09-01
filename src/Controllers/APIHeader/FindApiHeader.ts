import { NextApiRequest, NextApiResponse } from 'next';
import { APIHandler } from './APIHandler';
import mongoose from 'mongoose';

export class FindAPIHandler extends APIHandler {
  constructor(modelName: string ) {
    super(modelName);
  }

  protected async post(req: NextApiRequest, res: NextApiResponse) {
    const { filter, project, populateOptions, skip, pageSize, sort } = req.body;

    try {
      let conn=await this.connect(); 
      //let query =  this.getModel(this.modelName)?.find(filter, project)
      //await this.connect();
      let query = conn?.model(this.modelName) .find(filter, project)
  
        .skip(skip)
        .limit(pageSize)
        .sort(sort);

      if (query && Array.isArray(populateOptions)) {
        populateOptions.forEach((populate) => {
          query = query!.populate(populate);
        });
      }
       /* query!.populate({
          path: 'trans',
          populate: {
            path: 'image',
            
          }
        });*/

      if (query) {
        const stream = await query.exec();
       //this.disconnect();

        if (!stream) {
          return res.status(404).json({ message: 'Records not found' });
        }

        res.status(200).json(stream);
      } else {
        res.status(500).json({ message: 'Failed to create query.' });
      }
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
