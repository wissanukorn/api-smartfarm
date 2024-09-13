import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface ITicketTeam extends Document {
  _id: string;
  name: string;
  lineToken?:string; 
}

const TicketTeamSchema: Schema = new Schema({
  _id: { type: String, required: true, default: () => uuidv4() },
  name: { type: String, required: true },
  lineToken: { type: String, }
});

export const TicketTeamModel = { name: 'TicketTeam', schema: TicketTeamSchema };
