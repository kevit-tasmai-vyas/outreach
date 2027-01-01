import { Schema } from 'mongoose';
export declare const WorkspaceUserSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    email: string;
    password: string;
    accessto: import("mongoose").Types.DocumentArray<{
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, import("mongoose").Types.Subdocument<import("mongodb").ObjectId, unknown, {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, {}, {}> & {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }>;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    name: string;
    email: string;
    password: string;
    accessto: import("mongoose").Types.DocumentArray<{
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, import("mongoose").Types.Subdocument<import("mongodb").ObjectId, unknown, {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, {}, {}> & {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }>;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    email: string;
    password: string;
    accessto: import("mongoose").Types.DocumentArray<{
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, import("mongoose").Types.Subdocument<import("mongodb").ObjectId, unknown, {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, {}, {}> & {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }>;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    name: string;
    email: string;
    password: string;
    accessto: import("mongoose").Types.DocumentArray<{
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, import("mongoose").Types.Subdocument<import("mongodb").ObjectId, unknown, {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }, {}, {}> & {
        role: "editor" | "viewer";
        workspaceId?: import("mongoose").Types.ObjectId | null | undefined;
    }>;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
