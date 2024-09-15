import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// 8. ChangeImpact
interface IChangeImpact extends Document {
  _id: string;
  environmentAffected: string[]; // Array of EnvironmentAffected IDs
  componentAffected: string;
  changeReviews: string[]; // Array of ChangeReviews IDs
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const ChangeImpactSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  environmentAffected: [{ type: String, required: true, ref: 'EnvironmentAffected' }],
  componentAffected: { type: String, required: true },
  changeReviews: [{ type: String, required: true, ref: 'ChangeReviews' }],
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const ChangeImpactModel = {name:'ChangeImpact', schema:ChangeImpactSchema};
