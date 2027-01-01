import { Schema } from 'mongoose';
export declare const MessageTemplateSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    type: "Text" | "Text & Image";
    text: string;
    workspaceId: import("mongoose").Types.ObjectId;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    name: string;
    type: "Text" | "Text & Image";
    text: string;
    workspaceId: import("mongoose").Types.ObjectId;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    type: "Text" | "Text & Image";
    text: string;
    workspaceId: import("mongoose").Types.ObjectId;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    type: "Text" | "Text & Image";
    text: string;
    workspaceId: import("mongoose").Types.ObjectId;
    imageUrl?: string | null | undefined;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
