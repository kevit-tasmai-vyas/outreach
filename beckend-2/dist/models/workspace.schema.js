import { Schema } from 'mongoose';
export const WorkspaceSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
}, { timestamps: true });
//# sourceMappingURL=workspace.schema.js.map