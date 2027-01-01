import { Model } from 'mongoose';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
export declare class WorkspacesService {
    private readonly workspaceModel;
    constructor(workspaceModel: Model<any>);
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    createWorkspace(createWorkspaceDto: CreateWorkspaceDto, adminId: string): Promise<any>;
    updateWorkspace(id: string, updateWorkspaceDto: UpdateWorkspaceDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
