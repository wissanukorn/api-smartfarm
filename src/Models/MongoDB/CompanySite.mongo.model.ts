import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ICompanySite extends Document {
  _id: string;
  companySiteId: string;
  companyId: string;
  name: string;
}

const CompanySiteSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  companySiteId: { type: String, required: true },
  companyId: { type: String, required: true },
  name: { type: String, required: true }
});

export const CompanySiteModel = { name: 'CompanySite', schema: CompanySiteSchema };
