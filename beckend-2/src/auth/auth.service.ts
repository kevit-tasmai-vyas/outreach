import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel('Admin') private readonly adminModel: Model<any>,
    private readonly jwtService: JwtService,
  ) { }

  async adminLogin(dto: LoginDto) {
    const admin = await this.adminModel.findOne({ email: dto.email.toLowerCase() });

    if (!admin || !(await bcrypt.compare(dto.password, admin.password))) {
      throw new UnauthorizedException('Wrong email or password');
    }

    const token = await this.jwtService.signAsync(
      { sub: admin.id, type: 'admin' },
      { secret: process.env.JWT_SECRET, expiresIn: '30d' },
    );

    return { token, name: admin.name };
  }
}
