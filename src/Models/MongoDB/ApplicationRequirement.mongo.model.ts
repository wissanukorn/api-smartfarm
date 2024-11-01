
import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// 3. ApplicationRequirement
interface IApplicationRequirement extends Document {
    _id: string;
    detail: string;
    image?: string[];
    link?:string[];
    trans?:string[];
    type: number; // EApplicationRequirementType
    categoryId: string;
    status: number; // ApplicationRequirementStatus
    action: string; // TApplicationAction
    createdBy: string; // User ID
    createdAt: Date;
    updatedBy?:string;
    updatedAt?:Date;
    companyId?:string;
  }
  
  const ApplicationRequirementSchema: Schema = new Schema({
    _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
    detail: { type: String, required: true },
    image: [{ type: String ,ref: 'Image'} ],
    trans: [{ type: String,ref:"ApplicationRequirementTrans"}],
    link: [{ type: String,ref:"Link"}], //
    type: { type: Number, required: true },
    categoryId: { type: String, required: true, ref: 'ApplicationRequirementCategory' },
    status: { type: Number ,default:0},
    action: { type: String,default:0 },
    createdBy: { type: String, ref: 'User' },
    createdAt: { type: Date, default: () => new Date },
    updatedBy: { type: String, ref: 'User'},
    updatedAt: { type: Date, default: () => new Date},
    companyId: { type: String,  ref: 'Company' },
  });


// Export models
export const ApplicationRequirementModel = {name:'ApplicationRequirement', schema:ApplicationRequirementSchema};
