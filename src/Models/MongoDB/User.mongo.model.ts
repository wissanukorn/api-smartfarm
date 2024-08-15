import mongoose, { Schema, Document } from 'mongoose';

// 14. User
interface IUser extends Document {
  _id: string;
  username: string;
  company: string;
  empId: string;
  email: string;
}

const UserSchema: Schema = new Schema({
  _id: { type: String, required: true },
  username: { type: String, required: true },
  company: { type: String, required: true },
  empId: { type: String, required: true },
  email: { type: String, required: true }
});

// Export models
export const UserModel = mongoose.model<IUser>('User', UserSchema);
