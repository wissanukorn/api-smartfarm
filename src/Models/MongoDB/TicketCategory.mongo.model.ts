import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
// 16. TicketCategory
interface ITicketCategory extends Document {
  _id: string;
  type: string; // Reference to TicketType
  name: string;
  SLA:number;
}

const TicketCategorySchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  type: { type: String, required: true, ref: 'TicketType' },
  name: { type: String, required: true },
  SLA: { type: Number ,default:0}
});

// Export models
export const TicketCategoryModel = {name:'TicketCategory', schema:TicketCategorySchema};
