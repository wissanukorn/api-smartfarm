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
  //efface: string;
  hours: number;
  image?: string; // Reference to Image._id
  caseId?: string;
  correctiveId?: string;
  preventiveId?: string;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const EventIssueTransSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  transType: { type: Number, required: true },
  detail: { type: String, required: true },
  effect: { type: String},
  preventiveApprove: { type: String },
  preventiveApproveDate: { type: Date },
  rating: { type: Number },
  risk: { type: Number},
  //efface: { type: String },
  hours: { type: Number,  },
  image: { type: String, ref: 'Image' },
  causeId: { type: String ,  ref: 'EventIssueCause' },
  correctiveId: { type: String ,  ref: 'EventIssueCorrective' },
  preventiveId: { type: String ,  ref: 'EventIssuePreventive' },
  createdBy: { type: String,  ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const EventIssueTransModel ={name:'EventIssueTrans', schema:EventIssueTransSchema};
