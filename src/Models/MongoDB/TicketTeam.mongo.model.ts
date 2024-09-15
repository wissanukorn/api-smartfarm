import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ITicketTeam extends Document {
  _id: string;
  name: string;
  lineToken?:string; 
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const TicketTeamSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  name: { type: String, required: true },
  lineToken: { type: String, },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

export const TicketTeamModel = { name: 'TicketTeam', schema: TicketTeamSchema };
