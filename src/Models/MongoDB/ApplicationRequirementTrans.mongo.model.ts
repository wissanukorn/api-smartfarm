import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 12. ApplicationRequirementTrans
interface IApplicationRequirementTrans extends Document {
  _id: string;
  detail: string;
  action: number; // ApplicationRequirementTransType
  image?: string; // Reference to Image._id
  link?: string; 
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const ApplicationRequirementTransSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  action: { type: Number, required: true },
  detail: { type: String, required: true },
  
  image: { type: String, ref: 'Image' },
  link: { type: String, ref: 'Link' },
 
  createdBy: { type: String,  ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const ApplicationRequirementTransModel ={name:'ApplicationRequirementTrans', schema:ApplicationRequirementTransSchema};
