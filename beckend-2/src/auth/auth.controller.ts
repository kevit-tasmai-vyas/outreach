import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { AdminGuard } from './admin.guard.js';


@Controller('admin/auth')
export class AuthController {
      constructor(private authService: AuthService) {}

    @Post('login')
    login(@Body() loginDto: LoginDto){
        return this.authService.adminLogin(loginDto);
    }

    @Post('logout')
    @UseGuards(AdminGuard)
    logout() {
        return { message: 'Logged out successfully' };
    }

//     @Get('me')
//     @UseGuards(AdminGuard)
// me() {
//   return { message: 'You are an admin' };
// }
}
