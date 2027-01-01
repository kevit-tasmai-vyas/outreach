var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
let WorkspacesService = class WorkspacesService {
    workspaceModel;
    constructor(workspaceModel) {
        this.workspaceModel = workspaceModel;
    }
    async findAll() {
        return this.workspaceModel.find().sort({ createdAt: -1 }).exec();
    }
    async findOne(id) {
        const workspace = await this.workspaceModel.findById(id);
        if (!workspace) {
            throw new NotFoundException('Workspace not found');
        }
        return workspace;
    }
    async createWorkspace(createWorkspaceDto, adminId) {
        try {
            return this.workspaceModel.create({ ...createWorkspaceDto, createdBy: adminId });
        }
        catch (error) {
            throw new Error('Error creating workspace');
        }
    }
    async updateWorkspace(id, updateWorkspaceDto) {
        const workspace = await this.workspaceModel.findByIdAndUpdate(id, updateWorkspaceDto, {
            returnDocument: 'after',
            runValidators: true,
        }).exec();
        if (!workspace) {
            throw new NotFoundException('Workspace not found');
        }
        return workspace;
    }
    async remove(id) {
        const workspace = await this.workspaceModel.findByIdAndDelete(id);
        if (!workspace)
            throw new NotFoundException('Workspace not found');
        return { message: 'Workspace deleted' };
    }
};
WorkspacesService = __decorate([
    Injectable(),
    __param(0, InjectModel('Workspace')),
    __metadata("design:paramtypes", [Model])
], WorkspacesService);
export { WorkspacesService };
//# sourceMappingURL=workspaces.service.js.map