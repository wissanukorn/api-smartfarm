import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 16. TicketCategory
interface ITicketCategory extends Document {
  _id: string;
  type: string; // Reference to TicketType
  name: string;
  impact: number; // EChangeImpac
  SLA:number;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const TicketCategorySchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  impact: { type: Number, required: true },
  type: { type: String, required: true, ref: 'TicketType' },
  name: { type: String, required: true },
  SLA: { type: Number ,default:0},
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date,default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const TicketCategoryModel = {name:'TicketCategory', schema:TicketCategorySchema};
