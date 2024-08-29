import { NextApiRequest, NextApiResponse } from 'next';
import { MongoAdepter } from '@/adapter/MongoDB';
import NextCors from 'nextjs-cors';
import { authToken, runMiddleware } from '@/lib/middleware';
import { APIHandlerAbstract } from './APIHandlerAbstract';
import mongoose from 'mongoose';
import config from '@/config';

export class APIHandler extends APIHandlerAbstract {
  
  protected mongoAdapter: MongoAdepter;
  protected modelName: string;
  protected model: mongoose.Model<any> | null=null;
  constructor(modelName: string) {
    super();
    //this.mongoAdapter = new MongoAdepter();
    this.mongoAdapter = MongoAdepter.getInstance();
    this.modelName =modelName
 
  }

  protected async setupCors(req: NextApiRequest, res: NextApiResponse) {
    await NextCors(req, res, {
      methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
      origin: '*',
      optionsSuccessStatus: 200,
    });
  }

  protected async authenticate(req: NextApiRequest, res: NextApiResponse) {
    await runMiddleware(req, res, authToken(config.appId,["Admin"]));
  }

  protected async connect() {
    //if(this.mongoAdapter.status!="connected")
    await this.mongoAdapter.connect()
    this.model = this.mongoAdapter.getModel(this.modelName);
    return this.mongoAdapter.conn();
  }
  protected  getModel(_modelName:string) {
    return this.mongoAdapter.getModel(_modelName);
  }

  //protected disconnect() {
  //  this.mongoAdapter.disconnect();
  //}

  public async handle(req: NextApiRequest, res: NextApiResponse) {
    await this.setupCors(req, res);
    await this.authenticate(req, res);

    switch (req.method) {
      case 'GET':
        await this.get(req, res);
        break;
      case 'POST':
        await this.post(req, res);
        break;
      case 'PUT':
        await this.put(req, res);
        break;
      case 'PATCH':
        await this.patch(req, res);
        break;
      case 'DELETE':
        await this.delete(req, res);
        break;
      default:
        res.status(405).json({ message: 'Method not allowed' });
    }
  }

  // Methods to be overridden by child classes
  protected async get(req: NextApiRequest, res: NextApiResponse) {
    throw new Error("Method not implemented.");
  }

  protected async post(req: NextApiRequest, res: NextApiResponse) {
    throw new Error("Method not implemented.");
  }

  protected async put(req: NextApiRequest, res: NextApiResponse) {
    throw new Error("Method not implemented.");
  }
  protected async patch(req: NextApiRequest, res: NextApiResponse) {
    throw new Error("Method not implemented.");
  }

  protected async delete(req: NextApiRequest, res: NextApiResponse) {
    throw new Error("Method not implemented.");
  }
}
