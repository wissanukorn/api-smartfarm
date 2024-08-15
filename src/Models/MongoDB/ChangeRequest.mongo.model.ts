import mongoose, { Schema, Document } from 'mongoose';



// 5. ChangeRequest
interface IChangeRequest extends Document {
  _id: string;
  changeRequestType: number; // EChangeRequestType
  purposeAndBenefits: string;
  impactsIfNotImplemented: string;
  frequency: string;
  expectedExecutionDate: Date;
  changeStatus: number; // EChangeStatus
  changeControlId?: string;
}

const ChangeRequestSchema: Schema = new Schema({
  _id: { type: String, required: true },
  changeRequestType: { type: Number, required: true },
  purposeAndBenefits: { type: String, required: true },
  impactsIfNotImplemented: { type: String, required: true },
  frequency: { type: String, required: true },
  expectedExecutionDate: { type: Date, required: true },
  changeStatus: { type: Number, required: true },
  changeControlId: { type: String, ref: 'ChangeControl' }
});

// Export models
export const ChangeRequestModel = mongoose.model<IChangeRequest>('ChangeRequest', ChangeRequestSchema);
