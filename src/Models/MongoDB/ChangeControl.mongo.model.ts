import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// 6. ChangeControl
interface IChangeControl extends Document {
  _id: string;
  changeImplementation: string; // Reference to ChangeImplementation ID
  changeImpact: string; // Reference to ChangeImpact ID
  changeFallback: string; // Reference to ChangeFallback ID
  applicationChangeControlId?: string;
  emailManager:string;
}

const ChangeControlSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  changeImplementation: { type: String, required: true, ref: 'ChangeImplementation' },
  changeImpact: { type: String, required: true, ref: 'ChangeImpact' },
  changeFallback: { type: String, required: true, ref: 'ChangeFallback' },
  applicationChangeControlId: { type: String, ref: 'ApplicationChangeControl' },
  emailManager:{ type: String, required: true},
});

// Export models
export const ChangeControlModel = {name:'ChangeControl', schema:ChangeControlSchema};
