import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 12. EventIssueTrans
interface IEventIssueTrans extends Document {
  _id: string;
  transType: number; // EventIssueTransType
  detail: string;
  effect: string;
  preventiveApprove: string;
  preventiveApproveDate: Date;
  rating: number;
  risk: number;
  efface: string;
  hours: number;
  image?: string; // Reference to Image._id
  caseId?: string;
  correctiveId?: string;
  preventiveId?: string;
  createdBy: string; // User ID
  createdAt: Date;
}

const EventIssueTransSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  transType: { type: Number, required: true },
  detail: { type: String, required: true },
  effect: { type: String, required: true },
  preventiveApprove: { type: String, required: true },
  preventiveApproveDate: { type: Date, required: true },
  rating: { type: Number, required: true },
  risk: { type: Number, required: true },
  efface: { type: String, required: true },
  hours: { type: Number, required: true },
  image: { type: String, ref: 'Image' },
  caseId: { type: String },
  correctiveId: { type: String },
  preventiveId: { type: String },
  createdBy: { type: String, required: true, ref: 'User' },
  createdAt: { type: Date, required: true },
});

// Export models
export const EventIssueTransModel ={name:'EventIssueTrans', schema:EventIssueTransSchema};
