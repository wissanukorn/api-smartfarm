import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 1. Image
interface IImage extends Document {
    _id: string;
    image:string;
    name?:string;
    type?:string;
    size?:number;
    createdBy: string; // User ID
    createdAt: Date;
    updatedBy?:string;
    updatedAt?:Date;
    companyId?:string;
  }
  
  const ImageSchema: Schema = new Schema({
    _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
    image:{ type: String},
    name:{ type: String},
    type:{ type: String},
    size:{ type: Number},
    createdBy: { type: String, ref: 'User' },
    createdAt: { type: Date, default: () => new Date },
    updatedBy: { type: String, ref: 'User'},
    updatedAt: { type: Date, default: () => new Date},
    companyId: { type: String,  ref: 'Company' },
  });

  // Export models
export const ImageModel = {name:'Image', schema:ImageSchema};