import { Schema } from 'mongoose';
export const WorkspaceUserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    accessto: [
        {
            workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace' },
            role: { type: String, required: true, enum: ['editor', 'viewer'] }
        }
    ]
}, { timestamps: true });
WorkspaceUserSchema.index({ 'accessto.workspaceId': 1 });
//# sourceMappingURL=workspace-user.schema.js.map