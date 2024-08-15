import mongoose, { Schema, Document } from 'mongoose';



// 11. EventIssue
interface IEventIssue extends Document {
  _id: string;
  assetId: string;
  type: number; // EEventIssueType
  status: number; // EventIssueTransType
  preventiveApprove: boolean;
  preventiveApproveDate: Date;
  lastCauseTransId: string;
  lastCorrectiveId: string;
  lastPreventiveId: string;
  lastInformationTransId: string;
  lastCloseTransId: string;
  trans: string[]; // Array of EventIssueTransle IDs
}

const EventIssueSchema: Schema = new Schema({
  _id: { type: String, required: true },
  assetId: { type: String, required: true },
  type: { type: Number, required: true },
  status: { type: Number, required: true },
  preventiveApprove: { type: Boolean, required: true },
  preventiveApproveDate: { type: Date, required: true },
  lastCauseTransId: { type: String, ref: 'EventIssueTransle' },
  lastCorrectiveId: { type: String, ref: 'EventIssueTransle' },
  lastPreventiveId: { type: String, ref: 'EventIssueTransle' },
  lastInformationTransId: { type: String, ref: 'EventIssueTransle' },
  lastCloseTransId: { type: String, ref: 'EventIssueTransle' },
  trans: [{ type: String, ref: 'EventIssueTrans' }]
});

// Export models
export const EventIssueModel = mongoose.model<IEventIssue>('EventIssue', EventIssueSchema);
