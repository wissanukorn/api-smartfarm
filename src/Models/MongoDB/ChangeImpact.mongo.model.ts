import mongoose, { Schema, Document } from 'mongoose';


// 8. ChangeImpact
interface IChangeImpact extends Document {
  _id: string;
  environmentAffected: string[]; // Array of EnvironmentAffected IDs
  componentAffected: string;
  changeReviews: string[]; // Array of ChangeReviews IDs
}

const ChangeImpactSchema: Schema = new Schema({
  _id: { type: String, required: true },
  environmentAffected: [{ type: String, required: true, ref: 'EnvironmentAffected' }],
  componentAffected: { type: String, required: true },
  changeReviews: [{ type: String, required: true, ref: 'ChangeReviews' }]
});

// Export models
export const ChangeImpactModel = mongoose.model<IChangeImpact>('ChangeImpact', ChangeImpactSchema);
