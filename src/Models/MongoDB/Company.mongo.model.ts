import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 1. Company
interface ICompany extends Document {
    _id: string;
    company:string;
  }
  
  const CompanySchema: Schema = new Schema({
    _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
    company:{ type: String}
    
  });

  // Export models
export const CompanyModel = {name:'Company', schema:CompanySchema};