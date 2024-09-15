import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ICompanySite extends Document {
  _id: string;
  companySiteId: string;
  companyId: string;
  name: string;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;

}

const CompanySiteSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  companySiteId: { type: String, required: true },
  companyId: { type: String, required: true },
  name: { type: String, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
});

export const CompanySiteModel = { name: 'CompanySite', schema: CompanySiteSchema };
