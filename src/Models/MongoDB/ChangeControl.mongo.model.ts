import mongoose, { Schema, Document } from 'mongoose';


// 6. ChangeControl
interface IChangeControl extends Document {
  _id: string;
  changeImplementation: string; // Reference to ChangeImplementation ID
  changeImpact: string; // Reference to ChangeImpact ID
  changeFallback: string; // Reference to ChangeFallback ID
  applicationChangeControlId?: string;
}

const ChangeControlSchema: Schema = new Schema({
  _id: { type: String, required: true },
  changeImplementation: { type: String, required: true, ref: 'ChangeImplementation' },
  changeImpact: { type: String, required: true, ref: 'ChangeImpact' },
  changeFallback: { type: String, required: true, ref: 'ChangeFallback' },
  applicationChangeControlId: { type: String, ref: 'ApplicationChangeControl' }
});

// Export models
export const ChangeControlModel = mongoose.model<IChangeControl>('ChangeControl', ChangeControlSchema);
