import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 17. EnvironmentAffected
interface IEnvironmentAffected extends Document {
  _id: string;
  name: string;
}

const EnvironmentAffectedSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  name: { type: String, required: true }
});

// Export models
export const EnvironmentAffectedModel = {name:'EnvironmentAffected', schema:EnvironmentAffectedSchema};
