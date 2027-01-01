import { IsNotEmpty, IsString, ValidateIf } from 'class-validator';

export class UpdateWorkspaceDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  description?: string;
}