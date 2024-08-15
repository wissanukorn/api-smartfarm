import mongoose, { Schema, Document } from 'mongoose';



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
}

const TicketSchema: Schema = new Schema({
  _id: { type: String, required: true },
  ticketNumber: { type: String, required: true },
  subject: { type: String, required: true },
  type: { type: String, required: true, ref: 'TicketType' },
  category: { type: String, required: true, ref: 'TicketCategory' },
  status: { type: Number, required: true },
  createdBy: { type: String, required: true, ref: 'User' },
  assignedTo: { type: String, ref: 'User' },
  createdAt: { type: Date, required: true },
  updatedAt: { type: Date, required: true },
  detail: { type: String, required: true },
  image: { type: String, required: true, ref: 'Image' },
  changeId: { type: String, ref: 'ChangeRequest' },
  eventIssueId: { type: String, ref: 'EventIssue' }
});

// Export models
export const TicketModel = mongoose.model<ITicket>('Ticket', TicketSchema);
