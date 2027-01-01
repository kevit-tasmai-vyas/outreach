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
import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../../auth/admin.guard.js';
import { WorkspaceUsersService } from './workspace-users.service.js';
import { CreateWorkspaceUserDto } from './dto/create-workspace-user.dto.js';
import { UpdateWorkspaceUserDto } from './dto/update-workspace-user.dto.js';
let WorkspaceUsersController = class WorkspaceUsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    create(workspaceId, body) {
        return this.usersService.create(workspaceId, body);
    }
    findAll(workspaceId) {
        return this.usersService.findAll(workspaceId);
    }
    findOne(workspaceId, id) {
        return this.usersService.findOne(workspaceId, id);
    }
    update(workspaceId, id, body) {
        return this.usersService.update(workspaceId, id, body);
    }
    remove(workspaceId, id) {
        return this.usersService.remove(workspaceId, id);
    }
};
__decorate([
    Post(),
    __param(0, Param('workspaceId')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateWorkspaceUserDto]),
    __metadata("design:returntype", void 0)
], WorkspaceUsersController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Param('workspaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkspaceUsersController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('workspaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], WorkspaceUsersController.prototype, "findOne", null);
__decorate([
    Put(':id'),
    __param(0, Param('workspaceId')),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, UpdateWorkspaceUserDto]),
    __metadata("design:returntype", void 0)
], WorkspaceUsersController.prototype, "update", null);
__decorate([
    Delete(':id'),
    __param(0, Param('workspaceId')),
    __param(1, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], WorkspaceUsersController.prototype, "remove", null);
WorkspaceUsersController = __decorate([
    Controller('admin/workspaces/:workspaceId/users'),
    UseGuards(AdminGuard),
    __metadata("design:paramtypes", [WorkspaceUsersService])
], WorkspaceUsersController);
export { WorkspaceUsersController };
//# sourceMappingURL=workspace-users.controller.js.map