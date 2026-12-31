import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard.js';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { WorkspacesService } from './workspaces.service.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';

@Controller('admin/workspaces')
@UseGuards(AdminGuard)
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Post()
  create(@Body() createWorkspaceDto: CreateWorkspaceDto, @Req() request: any){
    return this.workspacesService.createWorkspace(createWorkspaceDto, request.admin.adminId)
   }
  
  @Get()
  findAll(){
    return this.workspacesService.findAll()
  }

  @Get(':id')
  findbyId(@Param() id: string){
    return this.workspacesService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateWorkspaceDto: UpdateWorkspaceDto) {
    return this.workspacesService.updateWorkspace(id, updateWorkspaceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workspacesService.remove(id);
  }
}
  
