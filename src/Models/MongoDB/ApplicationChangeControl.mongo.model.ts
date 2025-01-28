import mongoose, { Schema, Document } from 'mongoose';
import { execPath } from 'process';
import { v4 as uuidv4 } from 'uuid';



// 4. ApplicationChangeControl
interface IApplicationChangeControl extends Document {
  _id: string;
  platform: string;
  requirements: string[]; // Array of ApplicationRequirement IDs
  changeDFD: string[];
  status: number; // EApplicationStatus
  securityLevel:number;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

export const ApplicationChangeControlSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  platform: { type: String, required: true },
  requirements: [{ type: String, ref: 'ApplicationRequirement' }],
  changeDFD: [{ type: String, ref: 'ChangeDFD' }],
  status: { type: Number, required: true },
  securityLevel: { type: Number, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});


export const ApplicationChangeControlModel = { name: 'ApplicationChangeControl', schema: ApplicationChangeControlSchema }
// Export models
//export const ApplicationChangeControlModel = mongoose.model<IApplicationChangeControl>('ApplicationChangeControl', ApplicationChangeControlSchema);
