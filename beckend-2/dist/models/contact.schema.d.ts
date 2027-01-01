import { Schema } from 'mongoose';
export declare const ContactSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    phoneNumber: string;
    tags: string[];
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    phoneNumber: string;
    tags: string[];
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    phoneNumber: string;
    tags: string[];
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    phoneNumber: string;
    tags: string[];
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
