import { WorkspaceUsersService } from './workspace-users.service.js';
import { CreateWorkspaceUserDto } from './dto/create-workspace-user.dto.js';
import { UpdateWorkspaceUserDto } from './dto/update-workspace-user.dto.js';
export declare class WorkspaceUsersController {
    private readonly usersService;
    constructor(usersService: WorkspaceUsersService);
    create(workspaceId: string, body: CreateWorkspaceUserDto): Promise<{
        message: string;
    }>;
    findAll(workspaceId: string): Promise<any>;
    findOne(workspaceId: string, id: string): Promise<any>;
    update(workspaceId: string, id: string, body: UpdateWorkspaceUserDto): Promise<any>;
    remove(workspaceId: string, id: string): Promise<{
        message: string;
    }>;
}
