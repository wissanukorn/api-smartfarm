import mongoose, { Schema, Document } from 'mongoose';

// 16. TicketCategory
interface ITicketCategory extends Document {
  _id: string;
  type: string; // Reference to TicketType
  name: string;
}

const TicketCategorySchema: Schema = new Schema({
  _id: { type: String, required: true },
  type: { type: String, required: true, ref: 'TicketType' },
  name: { type: String, required: true }
});

// Export models
export const TicketCategoryModel = mongoose.model<ITicketCategory>('TicketCategory', TicketCategorySchema);
