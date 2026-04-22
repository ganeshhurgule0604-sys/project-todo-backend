import { PaginationDto } from 'src/common/dto';
import { ProjectStatus } from './project.enum';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ProjectDto {
  id?: number;

  name?: string;

  location?: string;

  status?: ProjectStatus;
}

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsString()
  @IsNotEmpty()
  location?: string;

  @IsEnum(ProjectStatus)
  @IsOptional() // optional because default exists in entity
  status?: ProjectStatus;
}

export class ProjectListDto extends PaginationDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  location?: string;

  @IsEnum(ProjectStatus)
  @IsOptional()
  status?: ProjectStatus;
}
