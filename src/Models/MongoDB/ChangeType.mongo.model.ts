import mongoose, { Schema, Document } from 'mongoose';


// 18. ChangeType
interface IChangeType extends Document {
  _id: string;
  name: string;
}

const ChangeTypeSchema: Schema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true }
});

// Export models
export const ChangeTypeModel = mongoose.model<IChangeType>('ChangeType', ChangeTypeSchema);
