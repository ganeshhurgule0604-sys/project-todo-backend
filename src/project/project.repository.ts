import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './project.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto, ProjectListDto } from './project.dto';

export class ProjectRepository {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepo: Repository<Project>,
  ) {}

  createProject(dto: CreateProjectDto) {
    const project = this.projectRepo.create(dto);

    return this.projectRepo.save(project);
  }

  updateProject(id: number, dto: Partial<CreateProjectDto>) {
    return this.projectRepo.update(id, dto);
  }

  getProject(id: number) {
    return this.projectRepo.findOneBy({ id: id });
  }

  getProjectList(dto: ProjectListDto) {
    const { name, location, status, limit = 10, page = 1 } = dto;
    const query = this.projectRepo.createQueryBuilder('project');

    if (name) {
      query.andWhere('project.name LIKE :name', {
        name: `%${name}%`,
      });
    }

    if (location) {
      query.andWhere('project.location LIKE :location', {
        location: `%${location}%`,
      });
    }

    if (status) {
      query.andWhere('project.status  =:status', {
        status,
      });
    }

    query.take(limit).skip((page - 1) * limit);

    return query.getManyAndCount();
  }
}
