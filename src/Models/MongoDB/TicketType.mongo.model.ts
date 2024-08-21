import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// 15. TicketType
interface ITicketType extends Document {
  _id: string;
  name: string;
}

const TicketTypeSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  name: { type: String, required: true }
});

// Export models
//export const TicketTypeModel = mongoose.model<ITicketType>('TicketType', TicketTypeSchema);
export const TicketTypeModel = { name: 'TicketType', schema: TicketTypeSchema }