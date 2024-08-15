import mongoose, { Schema, Document } from 'mongoose';




// 4. ApplicationChangeControl
interface IApplicationChangeControl extends Document {
  _id: string;
  platform: string;
  requirements: string[]; // Array of ApplicationRequirement IDs
  status: number; // EApplicationStatus
}

const ApplicationChangeControlSchema: Schema = new Schema({
  _id: { type: String, required: true },
  platform: { type: String, required: true },
  requirements: [{ type: String, ref: 'ApplicationRequirement' }],
  status: { type: Number, required: true }
});



// Export models
export const ApplicationChangeControlModel = mongoose.model<IApplicationChangeControl>('ApplicationChangeControl', ApplicationChangeControlSchema);
