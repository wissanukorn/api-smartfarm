import mongoose, { Schema, Document } from 'mongoose';


// 15. TicketType
interface ITicketType extends Document {
  _id: string;
  name: string;
}

const TicketTypeSchema: Schema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true }
});

// Export models
export const TicketTypeModel = mongoose.model<ITicketType>('TicketType', TicketTypeSchema);
