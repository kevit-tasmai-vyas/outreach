import { Module } from '@nestjs/common';
import { WorkspaceUsersController } from './workspace-users.controller.js';
import { WorkspaceUsersService } from './workspace-users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { WorkspaceSchema } from '../../models/workspace.schema.js';
import { WorkspaceUserSchema } from '../../models/workspace-user.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Workspace', schema: WorkspaceSchema }]),
    MongooseModule.forFeature([{ name: 'WorkspaceUser', schema: WorkspaceUserSchema }]),
    JwtModule.register({})
  ],
  controllers: [WorkspaceUsersController],
  providers: [WorkspaceUsersService]
})
export class WorkspaceUsersModule {

}
