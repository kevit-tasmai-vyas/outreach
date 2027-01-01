var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { WorkspaceUsersController } from './workspace-users.controller.js';
import { WorkspaceUsersService } from './workspace-users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { WorkspaceSchema } from '../../models/workspace.schema.js';
import { WorkspaceUserSchema } from '../../models/workspace-user.schema.js';
let WorkspaceUsersModule = class WorkspaceUsersModule {
};
WorkspaceUsersModule = __decorate([
    Module({
        imports: [
            MongooseModule.forFeature([{ name: 'Workspace', schema: WorkspaceSchema }]),
            MongooseModule.forFeature([{ name: 'WorkspaceUser', schema: WorkspaceUserSchema }]),
            JwtModule.register({})
        ],
        controllers: [WorkspaceUsersController],
        providers: [WorkspaceUsersService]
    })
], WorkspaceUsersModule);
export { WorkspaceUsersModule };
//# sourceMappingURL=workspace-users.module.js.map