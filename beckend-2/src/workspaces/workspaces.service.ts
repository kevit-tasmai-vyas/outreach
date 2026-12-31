import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateWorkspaceDto } from './dto/create-workspace.dto.js';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto.js';

@Injectable()
export class WorkspacesService {
  constructor(
    @InjectModel('Workspace') private readonly workspaceModel: Model<any>,
  ) {}

  async findAll() {
    return this.workspaceModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string){
    const workspace = await this.workspaceModel.findById(id);
    if(!workspace){
      throw new NotFoundException('Workspace not found');
    }
    return workspace;
  }

  async createWorkspace(createWorkspaceDto: CreateWorkspaceDto, adminId: string) {
    try {
      return this.workspaceModel.create({...createWorkspaceDto, createdBy: adminId})
    } catch (error: any) {
      throw new Error('Error creating workspace');
    }
  }

  async updateWorkspace(id: string,updateWorkspaceDto: UpdateWorkspaceDto,){
    const workspace = await this.workspaceModel.findByIdAndUpdate(id, updateWorkspaceDto, {
      returnDocument: 'after',
      runValidators: true,
    }).exec();
    if(!workspace){
       throw new NotFoundException('Workspace not found');
    }
    return workspace;
  }
  async remove(id: string) {
    const workspace = await this.workspaceModel.findByIdAndDelete(id);
    if (!workspace) throw new NotFoundException('Workspace not found');
    return { message: 'Workspace deleted' };
  }
}
