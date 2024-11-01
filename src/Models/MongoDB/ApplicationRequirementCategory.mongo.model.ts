import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';


// 2. ApplicationRequirementCategory
interface IApplicationRequirementCategory extends Document {
  _id: string;
  name: string;
  type: number,
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const ApplicationRequirementCategorySchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  name: { type: String, required: true },
  type: { type: Number, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});
// Export models
export const ApplicationRequirementCategoryModel = {name:'ApplicationRequirementCategory', schema:ApplicationRequirementCategorySchema};
