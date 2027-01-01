import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcrypt';

@Injectable()
export class WorkspaceUsersService {
    constructor(@InjectModel('WorkspaceUser') private workspaceUserModel: any,
        @InjectModel('Workspace') private workspaceModel: any) { }

    async create(workspaceId: string, body: any) {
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

            //  check they are not already in this workspace
            const found = user.accessto.find((a: any) => String(a.workspaceId) === workspaceId);
            if (found) throw new BadRequestException('User is already in this workspace');

            // add the workspace and save
            user.accessto.push({ workspaceId: workspaceId, role: body.role });
            await user.save();
            return { message: 'User added' };
          }

    

    async findAll(workspaceId: string) {
        return this.workspaceUserModel.find({ 'accessto.workspaceId': workspaceId })
    }

    async findOne(workspaceId: string, id: string) {
        const user = await this.workspaceUserModel.findOne({ _id: id, 'accessto.workspaceId': workspaceId })
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    // async update(workspaceId: string, id: string, body: any) {
    //     const user = await this.findOne(workspaceId, id);
    //     user.role = body.role;
    //     await user.save();
    //     return user;
    // }


    async update(workspaceId: string, id: string, body: any) {
        const user = await this.findOne(workspaceId, id);
        const access = user.accessto.find((a: any) => String(a.workspaceId) === workspaceId);

        if (body.name) {
            user.name = body.name;
        }
        if (body.role) {
            access.role = body.role;
        }

        await user.save();
        return user;
    }

    async remove(workspaceId: string, id: string) {
        const user = await this.findOne(workspaceId, id);

        user.accessto = user.accessto.filter((a: any) => String(a.workspaceId) !== workspaceId);

        if (user.accessto.length === 0) {
            await user.deleteOne();
        } else {
            await user.save();
        }
        return { message: 'User removed' };
    }
}