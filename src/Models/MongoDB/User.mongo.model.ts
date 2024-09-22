import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 14. User
interface IUser extends Document {
  _id: string;
  username: string;
  company: string;
  companySiteId:string;
  empId: string;
  email: string;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  isIT?:boolean;
}

const UserSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  username: { type: String, required: true },
  company: { type: String, required: true ,ref:"Company"},
  companySiteId: { type: String, required: true ,ref:"CompanySite"},
  empId: { type: String, required: true },
  email: { type: String, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  isIT: { type: Boolean},
});

// Export models
export const UserModel = {name: 'User', schema:UserSchema};
