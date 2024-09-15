import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 9. ChangeReviews
interface IChangeReviews extends Document {
  _id: string;
  impact: number; // EChangeImpac
  priority: number; // EChangePriority
  reviewer: string;
  tel: string;
  email: string;
  department: string;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const ChangeReviewsSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  impact: { type: Number, required: true },
  priority: { type: Number, required: true },
  reviewer: { type: String, required: true },
  tel: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const ChangeReviewsModel = {name:'ChangeReviews', schema:ChangeReviewsSchema};
