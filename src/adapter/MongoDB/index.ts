import mongoose, { ConnectOptions, Connection, Schema, Model } from 'mongoose';
import config from '../../config';
import Encrypt from '@/lib/Encrypt';
/*import { 
  ApplicationChangeControlModel, 
  ApplicationRequirementCategoryModel, 
  ApplicationRequirementModel, 
  ChangeControlModel, 
  ChangeFallbackModel, 
  ChangeImpactModel, 
  ChangeImplementationModel, 
  ChangeRequestModel, 
  ChangeReviewsModel, 
  ChangeTypeModel, 
  CompanyModel, 
  EnvironmentAffectedModel, 
  EventIssueModel, 
  EventIssueTransModel, 
  ImageModel, 
  TicketModel, 
  TicketTypeModel } from ' @/Models/MongoDB';*/
  import * as ModelsMongoDb from '@/Models/MongoDB';

const { mongoConfig } = config;

export class MongoAdepter {
  private static instance: MongoAdepter;
  private options: ConnectOptions = {
    autoIndex: false,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    family: 4,
  };
  private _uri = '';
  private _conn: Connection | null = null;
  private _status: 'none' | 'connected' | 'error' | 'disconnected' = 'none';
  private models: Record<string, Model<any>> = {};

  private constructor() {
    mongoose.set('debug', process.env.NODE_ENV!=="production");
    mongoose.Promise = Promise;
    const userAuth = JSON.parse(Encrypt.decrypt(mongoConfig.options.token));
    const user = {
      user: mongoConfig.options.user || userAuth?.user || '',
      pass: mongoConfig.options.pass || userAuth?.pass || '',
    };
    this._uri = `mongodb://${user.user}:${encodeURIComponent(
      user.pass
    )}@${mongoConfig.server}/${mongoConfig.database}`;
   
    this.init();
  }

  public static getInstance(): MongoAdepter {
    if (!MongoAdepter.instance) {
      MongoAdepter.instance = new MongoAdepter();
    }
    return MongoAdepter.instance;
  }
  public  connect =async() => {
    if( this._status!="connected") {
      await this.init()
    }
    return this._conn;
  }

  public async init(): Promise<void> {
    try {
      this._conn = await mongoose.createConnection(this._uri, this.options).asPromise();
      this.registerModels();
      this._conn.on('connected', (stream) => {
        this._status = 'connected';
        this.onConnected(stream);
      });

      this._conn.on('error', (err) => {
        this._status = 'error';
        this.onError(err);
      });

      this._conn.on('disconnected', () => {
        this._status = 'disconnected';
        this.onDisconnected();
      });
    } catch (error) {
      this._status = 'error';
      console.error('Connection failed', error);
    }
  }

  get status() {
    return this._status;
  }

  async disconnect(): Promise<void> {
    if (this._conn) await this._conn.close();
  }

  private onDisconnected() {
    console.log('connection disconnected');
  }

  private onConnected(stream: any) {
   
    console.log('connected to mongodb!');
    
  }

  private onError(err: any) {
    console.log('mongo error', err);
  }

  public conn() {
    return this._conn;
  }

  private registerModels() {
    // แนะนำให้ inject models มาผ่าน Dependency Injection หรือกำหนด model ล่วงหน้า
    /*const modelsToRegister = [
      ApplicationChangeControlModel,
      ApplicationRequirementModel,
      ApplicationRequirementCategoryModel,
      ChangeControlModel,
      ChangeFallbackModel,
      ChangeImpactModel,
      ChangeImplementationModel,
      ChangeRequestModel,
      ChangeReviewsModel,
      ChangeTypeModel,
      CompanyModel,
      EnvironmentAffectedModel,
      EventIssueModel,
      EventIssueTransModel,
      ImageModel,

      TicketModel,
      TicketTypeModel,
      // Add other models here
    ];*/
    Object.values(ModelsMongoDb).forEach((model) => {
      this._conn!.model(model.name, model.schema);
    });

    
  }

  public getModel(modelName: string) { //: mongoose.Model<any> | null
    //return this.models[modelName] || null;
    return this._conn!.model(modelName)
  }
}

// การใช้งาน
//const mongoAdapter = MongoAdepter.getInstance();
//const userModel = mongoAdapter.getModel('User');
