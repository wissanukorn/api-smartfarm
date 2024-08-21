import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// 18. ChangeType
interface IChangeType extends Document {
  _id: string;
  name: string;
}

const ChangeTypeSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  name: { type: String, required: true }
});

// Export models
export const ChangeTypeModel = {name:'ChangeType', schema:ChangeTypeSchema};
