import mongoose, { Schema, Document } from 'mongoose';



// 2. ApplicationRequirementCategory
interface IApplicationRequirementCategory extends Document {
  _id: string;
  name: string;
}

const ApplicationRequirementCategorySchema: Schema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true }
});
// Export models
export const ApplicationRequirementCategoryModel = mongoose.model<IApplicationRequirementCategory>('ApplicationRequirementCategory', ApplicationRequirementCategorySchema);
