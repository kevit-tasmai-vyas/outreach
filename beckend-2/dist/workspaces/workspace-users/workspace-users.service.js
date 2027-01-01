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
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcrypt';
let WorkspaceUsersService = class WorkspaceUsersService {
    workspaceUserModel;
    workspaceModel;
    constructor(workspaceUserModel, workspaceModel) {
        this.workspaceUserModel = workspaceUserModel;
        this.workspaceModel = workspaceModel;
    }
    async create(workspaceId, body) {
        const workspace = await this.workspaceModel.findById(workspaceId);
        if (!workspace) {
            throw new Error('Workspace not found');
        }
        const email = body.email.toLowerCase();
        let user = await this.workspaceUserModel.findOne({ email: email });
        if (!user) {
            if (!body.name || !body.password) {
                throw new BadRequestException('Name and password are required');
            }
            const password = await bcrypt.hash(body.password, 10);
            user = new this.workspaceUserModel({ name: body.name, email: email, password: password });
        }
        const found = user.accessto.find((a) => String(a.workspaceId) === workspaceId);
        if (found)
            throw new BadRequestException('User is already in this workspace');
        user.accessto.push({ workspaceId: workspaceId, role: body.role });
        await user.save();
        return { message: 'User added' };
    }
    async findAll(workspaceId) {
        return this.workspaceUserModel.find({ 'accessto.workspaceId': workspaceId });
    }
    async findOne(workspaceId, id) {
        const user = await this.workspaceUserModel.findOne({ _id: id, 'accessto.workspaceId': workspaceId });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
    async update(workspaceId, id, body) {
        const user = await this.findOne(workspaceId, id);
        const access = user.accessto.find((a) => String(a.workspaceId) === workspaceId);
        if (body.name) {
            user.name = body.name;
        }
        if (body.role) {
            access.role = body.role;
        }
        await user.save();
        return user;
    }
    async remove(workspaceId, id) {
        const user = await this.findOne(workspaceId, id);
        user.accessto = user.accessto.filter((a) => String(a.workspaceId) !== workspaceId);
        if (user.accessto.length === 0) {
            await user.deleteOne();
        }
        else {
            await user.save();
        }
        return { message: 'User removed' };
    }
};
WorkspaceUsersService = __decorate([
    Injectable(),
    __param(0, InjectModel('WorkspaceUser')),
    __param(1, InjectModel('Workspace')),
    __metadata("design:paramtypes", [Object, Object])
], WorkspaceUsersService);
export { WorkspaceUsersService };
//# sourceMappingURL=workspace-users.service.js.map