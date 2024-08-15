import mongoose, { Schema, Document } from 'mongoose';





// 10. ChangeFallback
interface IChangeFallback extends Document {
  _id: string;
  checkPoint: string;
  fallbackCriteria: string;
  fallbackPlan: string;
  fallbackDuration: string;
}

const ChangeFallbackSchema: Schema = new Schema({
  _id: { type: String, required: true },
  checkPoint: { type: String, required: true },
  fallbackCriteria: { type: String, required: true },
  fallbackPlan: { type: String, required: true },
  fallbackDuration: { type: String, required: true }
});

// Export models
export const ChangeFallbackModel = mongoose.model<IChangeFallback>('ChangeFallback', ChangeFallbackSchema);
