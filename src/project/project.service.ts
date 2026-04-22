import { CreateUpdateResponse, ResponseDto } from 'src/common/dto';
import { CreateProjectDto, ProjectDto, ProjectListDto } from './project.dto';
import { Project } from './project.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ProjectRepository } from './project.repository';

@Injectable()
export class ProjectService {
  constructor(private readonly projectRepo: ProjectRepository) {}

  async createProject(
    dto: CreateProjectDto,
  ): Promise<ResponseDto<CreateUpdateResponse>> {
    const result = await this.projectRepo.createProject(dto);

    return {
      data: { id: result.id, message: 'Project created successfully' },
      metaData: {},
    };
  }

  async update(
    id: number,
    dto: CreateProjectDto,
  ): Promise<ResponseDto<CreateUpdateResponse>> {
    await this.projectRepo.updateProject(id, dto);

    return {
      data: { id: id, message: 'Project updated successfully' },
      metaData: {},
    };
  }

  async getProjectId(id: number): Promise<ResponseDto<ProjectDto>> {
    const result = await this.projectRepo.getProject(id);

    if (!result) {
      throw new NotFoundException('Project not found');
    }

    return {
      data: this.mapProject(result),
      metaData: {},
    };
  }

  async getProjectList(
    dto: ProjectListDto,
  ): Promise<ResponseDto<ProjectDto[]>> {
    const { page = 1, limit = 10 } = dto;

    const [result, count] = await this.projectRepo.getProjectList(dto);

    return {
      data: result.map((r) => this.mapProject(r)),
      metaData: {
        count,
        page,
        limit,
      },
    };
  }

  private mapProject(project: Project): ProjectDto {
    return {
      id: project.id,
      name: project.name,
      location: project.location,
      status: project.status,
    };
  }
}
