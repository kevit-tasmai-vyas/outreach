import { Schema } from 'mongoose';
export const ContactSchema = new Schema({
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    name: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    tags: { type: [String], default: [] },
}, { timestamps: true });
ContactSchema.index({ workspaceId: 1, phoneNumber: 1 }, { unique: true });
ContactSchema.index({ workspaceId: 1, tags: 1 });
//# sourceMappingURL=contact.schema.js.map