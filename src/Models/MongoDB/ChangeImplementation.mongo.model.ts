import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 7. ChangeImplementation
interface IChangeImplementation extends Document {
  _id: string;
  assetId:string;
  reasonForChange: string;
  detailChange: string;
  changePriority: number; // EChangePriority
  changeType: string[]; // Array of ChangeType IDs
  implementationDateTime: Date;
  implementationDuration: number;
  changeCoordinator:string;
  implementer: string[]; // User ID
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
  projectPlanId?:string;
  link?:string[];
  image?:string[];
  budget?:number;
  //manHours?:number;
}

const ChangeImplementationSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  reasonForChange: { type: String, required: true },
  detailChange: { type: String, required: true },
  changePriority: { type: Number, required: true },
  changeType: [{ type: String, required: true, ref: 'ChangeType' }],
  implementationDateTime: { type: Date, required: true },
  implementationDuration: { type: Number, required: true },
  implementer: [{ type: String, required: true, ref: 'User' }],
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
  assetId: { type: String,  ref: 'Asset' },
  projectPlanId: { type: String},
  image: [{ type: String ,ref: 'Image'} ],
  link: [{ type: String,ref:"Link"}], 
  budget:{ type: Number, default: () =>0 },
  //Asset.mongo.model.tsmanHours: { type: Number},
});

// Export models
export const ChangeImplementationModel = {name:'ChangeImplementation',schema: ChangeImplementationSchema};
