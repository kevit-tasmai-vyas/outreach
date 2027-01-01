import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateWorkspaceUserDto {
  @IsEmail()
  email: string;

  @IsIn(['editor', 'viewer'])
  role: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @MinLength(6)
  password?: string;
}