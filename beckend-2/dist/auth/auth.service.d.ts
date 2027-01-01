import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthService {
    private readonly adminModel;
    private readonly jwtService;
    constructor(adminModel: Model<any>, jwtService: JwtService);
    adminLogin(dto: LoginDto): Promise<{
        token: string;
        name: any;
    }>;
}
