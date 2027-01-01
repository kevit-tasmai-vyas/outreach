import { Schema } from 'mongoose';
export const AdminSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
}, { timestamps: true });
//# sourceMappingURL=admin.schema.js.map