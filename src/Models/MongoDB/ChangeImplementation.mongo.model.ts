import mongoose, { Schema, Document } from 'mongoose';



// 7. ChangeImplementation
interface IChangeImplementation extends Document {
  _id: string;
  reasonForChange: string;
  detailChange: string;
  changePriority: number; // EChangePriority
  changeType: string[]; // Array of ChangeType IDs
  implementationDateTime: Date;
  implementationDuration: string;
  implementer: string; // User ID
}

const ChangeImplementationSchema: Schema = new Schema({
  _id: { type: String, required: true },
  reasonForChange: { type: String, required: true },
  detailChange: { type: String, required: true },
  changePriority: { type: Number, required: true },
  changeType: [{ type: String, required: true, ref: 'ChangeType' }],
  implementationDateTime: { type: Date, required: true },
  implementationDuration: { type: String, required: true },
  implementer: { type: String, required: true, ref: 'User' }
});

// Export models
export const ChangeImplementationModel = mongoose.model<IChangeImplementation>('ChangeImplementation', ChangeImplementationSchema);
