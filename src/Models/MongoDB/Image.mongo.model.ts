import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 1. Image
interface IImage extends Document {
    _id: string;
    image:string;
  }
  
  const ImageSchema: Schema = new Schema({
    _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
    image:{ type: String}
  });

  // Export models
export const ImageModel = {name:'Image', schema:ImageSchema};