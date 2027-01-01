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
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcrypt';
import { Model } from 'mongoose';
let AuthService = class AuthService {
    adminModel;
    jwtService;
    constructor(adminModel, jwtService) {
        this.adminModel = adminModel;
        this.jwtService = jwtService;
    }
    async adminLogin(dto) {
        const admin = await this.adminModel.findOne({ email: dto.email.toLowerCase() });
        if (!admin || !(await bcrypt.compare(dto.password, admin.password))) {
            throw new UnauthorizedException('Wrong email or password');
        }
        const token = await this.jwtService.signAsync({ sub: admin.id, type: 'admin' }, { secret: process.env.JWT_SECRET, expiresIn: '30d' });
        return { token, name: admin.name };
    }
};
AuthService = __decorate([
    Injectable(),
    __param(0, InjectModel('Admin')),
    __metadata("design:paramtypes", [Model,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map