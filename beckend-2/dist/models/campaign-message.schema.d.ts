import { Schema } from 'mongoose';
export declare const CampaignMessageSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    workspaceId: import("mongoose").Types.ObjectId;
    campaignId: import("mongoose").Types.ObjectId;
    contactId: import("mongoose").Types.ObjectId;
    contactName: string;
    phoneNumber: string;
    contactTags: string[];
    templateName: string;
    messageType: string;
    messageText: string;
    status: "sent" | "failed";
    sentAt: NativeDate;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    workspaceId: import("mongoose").Types.ObjectId;
    campaignId: import("mongoose").Types.ObjectId;
    contactId: import("mongoose").Types.ObjectId;
    contactName: string;
    phoneNumber: string;
    contactTags: string[];
    templateName: string;
    messageType: string;
    messageText: string;
    status: "sent" | "failed";
    sentAt: NativeDate;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    workspaceId: import("mongoose").Types.ObjectId;
    campaignId: import("mongoose").Types.ObjectId;
    contactId: import("mongoose").Types.ObjectId;
    contactName: string;
    phoneNumber: string;
    contactTags: string[];
    templateName: string;
    messageType: string;
    messageText: string;
    status: "sent" | "failed";
    sentAt: NativeDate;
    imageUrl?: string | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    workspaceId: import("mongoose").Types.ObjectId;
    campaignId: import("mongoose").Types.ObjectId;
    contactId: import("mongoose").Types.ObjectId;
    contactName: string;
    phoneNumber: string;
    contactTags: string[];
    templateName: string;
    messageType: string;
    messageText: string;
    status: "sent" | "failed";
    sentAt: NativeDate;
    imageUrl?: string | null | undefined;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
