import { Schema } from 'mongoose';
export const CampaignSchema = new Schema({
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    name: { type: String, required: true },
    templateId: { type: Schema.Types.ObjectId, ref: 'MessageTemplate', required: true },
    targetTags: { type: [String], required: true },
    status: { type: String, default: 'draft', enum: ['draft', 'running', 'completed'] },
    launchedAt: { type: Date },
    completedAt: { type: Date },
    isDeleted: { type: Boolean, default: false },
}, { timestamps: true });
CampaignSchema.index({ workspaceId: 1, createdAt: -1 });
CampaignSchema.index({ workspaceId: 1, status: 1, completedAt: 1 });
//# sourceMappingURL=campaign.schema.js.map