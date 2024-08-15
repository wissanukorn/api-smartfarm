import mongoose, { Schema, Document } from 'mongoose';

// 17. EnvironmentAffected
interface IEnvironmentAffected extends Document {
  _id: string;
  name: string;
}

const EnvironmentAffectedSchema: Schema = new Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true }
});

// Export models
export const EnvironmentAffectedModel = mongoose.model<IEnvironmentAffected>('EnvironmentAffected', EnvironmentAffectedSchema);
