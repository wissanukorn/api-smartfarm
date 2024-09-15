import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 5. ChangeRequest
interface IChangeRequest extends Document {
  _id: string;
  changeRequestType: number; // EChangeRequestType
  purposeAndBenefits: string;
  impactsIfNotImplemented: string;
  frequency: string;
  expectedExecutionDate: Date;
  changeStatus: number; // EChangeStatus
  changeControlId?: string;
  emailManager:string;
  managerApproved?:boolean;
  dateManagerApproved?: Date;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;

}

const ChangeRequestSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  changeRequestType: { type: Number, required: true },
  purposeAndBenefits: { type: String, required: true },
  impactsIfNotImplemented: { type: String },
  frequency: { type: String, required: true },
  expectedExecutionDate: { type: Date, required: true },
  changeStatus: { type: Number, required: true },
  changeControlId: { type: String, ref: 'ChangeControl' },
  emailManager:{ type: String, required: true},
  dateManagerApproved: { type: Date },
  managerApproved:{ type:Boolean},
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

// Export models
export const ChangeRequestModel = {name:'ChangeRequest', schema:ChangeRequestSchema};
