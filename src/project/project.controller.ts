import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ProjectService } from './project.service';
import { CreateProjectDto, ProjectListDto } from './project.dto';

@Controller('project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  // ✅ CREATE
  @Post('create')
  createProject(@Body() dto: CreateProjectDto) {
    return this.projectService.createProject(dto);
  }

  // ✅ UPDATE
  @Patch('update/:id')
  updateProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateProjectDto, // better: UpdateProjectDto
  ) {
    return this.projectService.update(id, dto);
  }

  // ✅ GET BY ID
  @Get(':id')
  getProjectById(@Param('id', ParseIntPipe) id: number) {
    return this.projectService.getProjectId(id);
  }

  // ✅ LIST WITH FILTER + PAGINATION
  @Get('list')
  getProjectList(@Query() query: ProjectListDto) {
    return this.projectService.getProjectList(query);
  }
}
