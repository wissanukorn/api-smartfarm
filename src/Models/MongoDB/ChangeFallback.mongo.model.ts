import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';




// 10. ChangeFallback
interface IChangeFallback extends Document {
  _id: string;
  checkPoint: string;
  fallbackCriteria: string;
  fallbackPlan: string;
  fallbackDuration: string;
}

const ChangeFallbackSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  checkPoint: { type: String, required: true },
  fallbackCriteria: { type: String, required: true },
  fallbackPlan: { type: String, required: true },
  fallbackDuration: { type: String, required: true }
});

// Export models
export const ChangeFallbackModel = {name:'ChangeFallback', schema:ChangeFallbackSchema};
