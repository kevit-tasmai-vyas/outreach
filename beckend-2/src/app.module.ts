import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { WorkspaceUsersModule } from './workspaces/workspace-users/workspace-users.module.js';
import { WorkspacesModule } from './workspaces/workspaces.module.js';
import 'dotenv/config';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI!),
    AuthModule,
    WorkspaceUsersModule,
    WorkspacesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


// imports: [
//     ConfigModule.forRoot({ isGlobal: true }),
//     MongooseModule.forRootAsync({
//       inject: [ConfigService],
//       useFactory: (config: ConfigService) => ({
//         uri: config.getOrThrow<string>('MONGO_URI'),
//       }),
//     }),
//   ],