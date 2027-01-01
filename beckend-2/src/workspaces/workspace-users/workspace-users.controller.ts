import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../../auth/admin.guard.js';
import { WorkspaceUsersService } from './workspace-users.service.js';
import { CreateWorkspaceUserDto } from './dto/create-workspace-user.dto.js';
import { UpdateWorkspaceUserDto } from './dto/update-workspace-user.dto.js';

@Controller('admin/workspaces/:workspaceId/users')
@UseGuards(AdminGuard)
export class WorkspaceUsersController {
    constructor(private readonly usersService: WorkspaceUsersService) { }

    @Post()
    create(@Param('workspaceId') workspaceId: string, @Body() body: CreateWorkspaceUserDto) {
        return this.usersService.create(workspaceId, body);
    }

    @Get()
    findAll(@Param('workspaceId') workspaceId: string) {
        return this.usersService.findAll(workspaceId);
    }

    @Get(':id')
    findOne(@Param('workspaceId') workspaceId: string, id: string) {
        return this.usersService.findOne(workspaceId, id);
    }

    @Put(':id')
    update(@Param('workspaceId') workspaceId: string, id: string, @Body() body: UpdateWorkspaceUserDto) {
        return this.usersService.update(workspaceId, id, body);
    }

    @Delete(':id')
    remove(@Param('workspaceId') workspaceId: string, @Param('id') id: string) {
        return this.usersService.remove(workspaceId, id);
    }
}
