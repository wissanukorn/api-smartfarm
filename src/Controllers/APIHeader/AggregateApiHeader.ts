import { NextApiRequest, NextApiResponse } from 'next';
import { APIHandler } from './APIHandler';
import mongoose from 'mongoose';

export class AggregateApiHeader extends APIHandler {
  constructor(modelName: string ) {
    super(modelName);
  }
  protected async post(req: NextApiRequest, res: NextApiResponse) {
    const { aggregate, options, skip, pageSize, sort } = req.body;

    if (!aggregate || !Array.isArray(aggregate)) {
      return res.status(400).json({ message: 'Invalid aggregate input' });
    }

    try {
      let conn = await this.connect(); 
      if (!conn) {
        throw new Error('Failed to establish a connection');
      }

      let query = conn.model(this.modelName).aggregate(aggregate);

      if (skip) query = query.skip(skip);
      if (pageSize) query = query.limit(pageSize);
      if (sort) query = query.sort(sort);

      const stream = await query.exec();

      if (!stream ) {//|| stream.length === 0
        return res.status(404).json({ message: 'Records not found' });
      }

      res.status(200).json(stream);
    } catch (error: any) {
      console.error('Error executing query:', error);
      res.status(500).json({ message: error.message });
    }
  }

  
}
