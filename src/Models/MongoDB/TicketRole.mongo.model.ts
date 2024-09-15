import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ITicketRole extends Document {
  _id: string;
  siteId: string; // Reference to CompanySite
  categoryId: string;
  type: string; // Reference to TicketType
  teamId: string; // Reference to TicketTeam
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const TicketRoleSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  companySiteId: { type: String, required: true, ref: 'CompanySite' },
  categoryId: { type: String, required: true ,ref:"TicketCategory"},
  type: { type: String, required: true ,ref:"TicketType"},
  teamId: { type: String, required: true, ref: 'TicketTeam' },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

export const TicketRoleModel = { name: 'TicketRole', schema: TicketRoleSchema };
