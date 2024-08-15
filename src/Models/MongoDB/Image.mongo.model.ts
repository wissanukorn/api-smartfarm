import mongoose, { Schema, Document } from 'mongoose';
// 1. Image
interface IImage extends Document {
    _id: string;
  }
  
  const ImageSchema: Schema = new Schema({
    _id: { type: String, required: true }
  });

  // Export models
export const ImageModel = mongoose.model<IImage>('Image', ImageSchema);