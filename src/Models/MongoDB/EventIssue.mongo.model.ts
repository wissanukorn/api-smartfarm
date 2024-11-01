import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 11. EventIssue
interface IEventIssue extends Document {
  _id: string;
  assetId: string;
  type: number; // EEventIssueType
  status: number; // EventIssueTransType
  preventiveApprove: boolean;
  preventiveApproveDate: Date;
  lastCauseTransId: string;
  lastCorrectiveId: string;
  lastPreventiveId: string;
  lastInformationTransId: string;
  lastCloseTransId: string;
  trans: string[]; // Array of EventIssueTransle IDs
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
  
}

const EventIssueSchema: Schema = new Schema({
  _id: { type: String,  default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  assetId: { type: String,ref:'Asset'},
  type: { type: Number, required: true },
  status: { type: Number, required: true },
  preventiveApprove: { type: Boolean,  },
  preventiveApproveDate: { type: Date,  },
  lastCauseTransId: { type: String, ref: 'EventIssueTrans' },
  lastCorrectiveId: { type: String, ref: 'EventIssueTrans' },
  lastPreventiveId: { type: String, ref: 'EventIssueTrans' },
  lastInformationTransId: { type: String, ref: 'EventIssueTrans' },
  lastCloseTransId: { type: String, ref: 'EventIssueTrans' },
  trans: [{ type: String, ref: 'EventIssueTrans' }],
  createdBy: { type: String,  ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const EventIssueModel = {name:'EventIssue', schema:EventIssueSchema};
