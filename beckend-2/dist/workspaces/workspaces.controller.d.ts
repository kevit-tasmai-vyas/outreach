import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { WorkspacesService } from './workspaces.service.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';
export declare class WorkspacesController {
    private readonly workspacesService;
    constructor(workspacesService: WorkspacesService);
    create(createWorkspaceDto: CreateWorkspaceDto, request: any): Promise<any>;
    findAll(): Promise<any[]>;
    findbyId(id: string): Promise<any>;
    update(id: string, updateWorkspaceDto: UpdateWorkspaceDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
