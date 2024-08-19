
import mongoose, { ConnectOptions, Connection } from "mongoose";
//import { model, connect } from 'mongoose';
import config from "../../config";
import Encrypt from "@/lib/Encrypt";

//import dayjs from 'dayjs'


const { mongoConfig } = config;
export class MongoAdepter {
  private options :ConnectOptions ={
    autoIndex: false, // Don't build indexes
    connectTimeoutMS: 10000, // Give up initial connection after 10 seconds
    socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    family: 4, // Use IPv4, skip trying IPv6

  }
  private _uri =""
  private _conn :Connection|null=null
  private _status :"none"|"connected"|"error"|"disconnected"="none"
  constructor(){
    mongoose.set("debug", true)//process.env.NODE_ENV != "production");
    mongoose.Promise = Promise;
    const userAuth = JSON.parse( Encrypt.decrypt(mongoConfig.options.token));
    const user = {
      user: mongoConfig.options.user || userAuth?.user || "",
      pass: mongoConfig.options.pass || userAuth?.pass || "",
    }
    this._uri = `mongodb://${user.user}:${encodeURIComponent(user.pass)}@${mongoConfig.server}/${mongoConfig.database}`
    this.connect()
  }
  connect(){
    this._conn = mongoose.createConnection(this._uri,this.options);
   
    this._conn.on('connected', stream => {
      this._status="connected"
      this.onConnected(stream)
    });
    this._conn.on('error', err => {
      this._status="error"
      this.onError(err)
    });
    this._conn.on('disconnected', () => {
      this._status="disconnected"
      this.onDisconnected()
    });
    
   
   
  } 
  get status() {
    {return this._status}
  } 
  async disconnect(): Promise<void> {
    if(this._conn)
      await this._conn.close();
  }
  
  onDisconnected(){
   
    console.log('connection disconnected');
    /*if(this._conn) {
      console.log("config",this._conn.host,this._conn.db.databaseName)
    }*/
    
  }
  onConnected(stream:any){
    console.log('connected to mongodb!');
   /*if(this._conn) {
      console.log("config",this._conn.host,this._conn.db.databaseName)
      
    }*/
  }
  onError(err:any){
    console.log("mongo error",err);
    /*if(this._conn) {
      console.log("config",this._conn.host,this._conn.db.databaseName)
    }*/
  }
  conn () {
    return this._conn
  }
  
    
}








//const userAuth =getAuth(mongoConfig.options.token,sessionSecret);




//mongoConfig.Uri="mongodb://admin_invtdb:EPP%40iot480%28%29%25@172.18.0.103/invtdb"





