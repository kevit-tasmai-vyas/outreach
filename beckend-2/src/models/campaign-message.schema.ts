import { Schema } from 'mongoose';

export const CampaignMessageSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true },
    contactId: { type: Schema.Types.ObjectId, ref: 'Contact', required: true },

    // copied at send time, so later edits do not change old messages
    contactName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    contactTags: { type: [String], default: [] },
    templateName: { type: String, required: true },
    messageType: { type: String, required: true },
    messageText: { type: String, required: true },
    imageUrl: { type: String },

    status: { type: String, default: 'sent', enum: ['sent', 'failed'] },
    sentAt: { type: Date, required: true },
  },
  { timestamps: true },
);

CampaignMessageSchema.index({ campaignId: 1, contactId: 1 }, { unique: true });
CampaignMessageSchema.index({ workspaceId: 1, sentAt: 1 });