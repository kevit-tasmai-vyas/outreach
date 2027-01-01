export declare class WorkspaceUsersService {
    private workspaceUserModel;
    private workspaceModel;
    constructor(workspaceUserModel: any, workspaceModel: any);
    create(workspaceId: string, body: any): Promise<{
        message: string;
    }>;
    findAll(workspaceId: string): Promise<any>;
    findOne(workspaceId: string, id: string): Promise<any>;
    update(workspaceId: string, id: string, body: any): Promise<any>;
    remove(workspaceId: string, id: string): Promise<{
        message: string;
    }>;
}
