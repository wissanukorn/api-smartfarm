import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

// สร้าง Interface สำหรับ DFDTable
export interface IDFDTable extends Document {
  _id: string;
  DFDTable: string;
  description: string;
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?: string;
  updatedAt?: Date;
  companyId?: string;
}

// สร้าง Schema สำหรับ DFDTable
const DFDTableSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  DFD: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date() },
  updatedBy: { type: String, ref: 'User' },
  updatedAt: { type: Date, default: () => new Date() },
  companyId: { type: String, ref: 'Company' },
});

// Export models
export const DFDTableModel = { name: 'DFDTable', schema: DFDTableSchema };