import { MongoAdepter } from '@/adapter/MongoDB';
import mongoose, { Schema, Document } from 'mongoose';

import { v4 as uuidv4 } from 'uuid';

// 13. Ticket
interface ITicket extends Document {
  _id: string;
  ticketNumber: string;
  subject: string;
  type: string; // Reference to TicketType
  category: string; // Reference to TicketCategory._id
  status: number; // TicketStatus
  createdBy: string; // User ID
  assignedTo?: string; // User ID
  createdAt: Date;
  updatedAt: Date;
  detail: string;
  image: string; // Reference to Image._id
  changeId?: string; // Reference to ChangeRequest._id
  eventIssueId?: string; // Reference to EventIssue._id
  companyId?: string; // Reference to EventIssue._id
  companySiteId?: string; // Reference to EventIssue._id
}

const TicketSchema: Schema = new Schema({
  _id: { type: String, default: () => uuidv4() }, // ใช้ UUID สำหรับการสร้าง _id อัตโนมัติ
  ticketNumber: { type: String},
  subject: { type: String, required: true },
  type: { type: String, required: true, ref: 'TicketType' },
  category: { type: String, required: true, ref: 'TicketCategory' },
  status: { type: Number, required: true },

  assignedTo: { type: String, ref: 'User' },


  detail: { type: String, required: true },
  image: { type: String,  ref: 'Image' },
  
  changeId: { type: String, ref: 'ChangeRequest' },
  eventIssueId: { type: String, ref: 'EventIssue' },
  companyId: { type: String, required: true, ref: 'Company' },
  companySiteId:{ type: String, ref: 'Company' },

  createdBy: { type: String, required: true, ref: 'User' },
  createdAt: { type: Date, required: true,default: () => new Date },
  updatedBy: { type: String, ref: 'User'},
  updatedAt: { type: Date, default: () => new Date},
});
TicketSchema.index({ companySiteId: 1 });
TicketSchema.index({ companyId: 1 });
TicketSchema.index({ ticketNumber: 1 });
TicketSchema.index({ createdBy: 1 });
TicketSchema.index({ category: 1 });
TicketSchema.index({ type: 1 });
TicketSchema.index({ status: 1 });

TicketSchema.index({ companySiteId: 1 ,category:1,type:1,status:1});

// Pre-save middleware for generating ticketNumber
TicketSchema.pre<ITicket>('save', async function(next) {
  const ticket = this;
  if (!ticket.isNew) {
    return next();
  }

  // Find the latest ticket where ticketNumber starts with "T" followed by digits only
  const lastTicket = await MongoAdepter.getInstance().getModel("Ticket").findOne(
    { ticketNumber: { $regex: /^T\d+$/ } },  // Regex for matching "T" followed by digits
    {},
    { sort: { ticketNumber: -1 } }
  );

  const lastNumber = lastTicket ? parseInt(lastTicket.ticketNumber.substring(1)) : 0;
  const nextNumber = (lastNumber + 1).toString().padStart(7, '0');

  ticket.ticketNumber = `T${nextNumber}`;
  ticket._id = `T${nextNumber}`;

  next();
});


// Export models
//export const TicketModel = mongoose.model<ITicket>('Ticket', TicketSchema);
export const TicketModel = { name: 'Ticket', schema: TicketSchema }
