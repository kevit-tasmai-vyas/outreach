import { Schema } from 'mongoose';
export declare const CampaignSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    status: "draft" | "running" | "completed";
    templateId: import("mongoose").Types.ObjectId;
    targetTags: string[];
    isDeleted: boolean;
    launchedAt?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    status: "draft" | "running" | "completed";
    templateId: import("mongoose").Types.ObjectId;
    targetTags: string[];
    isDeleted: boolean;
    launchedAt?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    status: "draft" | "running" | "completed";
    templateId: import("mongoose").Types.ObjectId;
    targetTags: string[];
    isDeleted: boolean;
    launchedAt?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    workspaceId: import("mongoose").Types.ObjectId;
    status: "draft" | "running" | "completed";
    templateId: import("mongoose").Types.ObjectId;
    targetTags: string[];
    isDeleted: boolean;
    launchedAt?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
