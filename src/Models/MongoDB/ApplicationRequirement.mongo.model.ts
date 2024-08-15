
import mongoose, { Schema, Document } from 'mongoose';


// 3. ApplicationRequirement
interface IApplicationRequirement extends Document {
    _id: string;
    detail: string;
    image?: string;
    type: number; // EApplicationRequirementType
    categoryId: string;
    status: number; // ApplicationRequirementStatus
    action: string; // TApplicationAction
  }
  
  const ApplicationRequirementSchema: Schema = new Schema({
    _id: { type: String, required: true },
    detail: { type: String, required: true },
    image: { type: String },
    type: { type: Number, required: true },
    categoryId: { type: String, required: true, ref: 'ApplicationRequirementCategory' },
    status: { type: Number, required: true },
    action: { type: String, required: true }
  });


// Export models
export const ApplicationRequirementModel = mongoose.model<IApplicationRequirement>('ApplicationRequirement', ApplicationRequirementSchema);
