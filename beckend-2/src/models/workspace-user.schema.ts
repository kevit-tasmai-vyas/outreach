import { Schema } from 'mongoose';

export const WorkspaceUserSchema = new Schema(
  {
    // workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    password: { type: String, required: true }, // hashed
    accessto:[
      {
        workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace' }, 
        role: { type: String, required: true, enum: ['editor', 'viewer'] }
      }
    ]
    // role: { type: String, required: true, enum: ['editor', 'viewer'] }
    
  },
  { timestamps: true },
);

// same email can be in many workspaces, but only once in each
// WorkspaceUserSchema.index({ email: 1, workspaceId: 1 }, { unique: true });
WorkspaceUserSchema.index({ 'accessto.workspaceId': 1 });

