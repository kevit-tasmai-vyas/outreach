import { IsIn, IsOptional, IsString } from 'class-validator';

export class UpdateWorkspaceUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsIn(['editor', 'viewer'])
  role?: string;
}