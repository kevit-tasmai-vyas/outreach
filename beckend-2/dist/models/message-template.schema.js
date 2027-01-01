import { Schema } from 'mongoose';
export const MessageTemplateSchema = new Schema({
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    name: { type: String, required: true },
    type: { type: String, required: true, enum: ['Text', 'Text & Image'] },
    text: { type: String, required: true },
    imageUrl: { type: String },
}, { timestamps: true });
MessageTemplateSchema.index({ workspaceId: 1 });
//# sourceMappingURL=message-template.schema.js.map