import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ITicketTeamUser extends Document {
  _id: string;
  userId: string;
  ISMA:boolean;
  teamId: string; // Reference to TicketTeam
  createdBy: string; // User ID
  createdAt: Date;
  updatedBy?:string;
  updatedAt?:Date;
  companyId?:string;
}

const TicketTeamUserSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  userId: { type: String, required: true ,ref: 'User'},
  ISMA: { type:Boolean },
  teamId: { type: String, required: true, ref: 'TicketTeam' },
  createdBy: { type: String, ref: 'User' },
  createdAt: { type: Date, default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
  companyId: { type: String,  ref: 'Company' },
});

export const TicketTeamUserModel = { name: 'TicketTeamUser', schema: TicketTeamUserSchema };
