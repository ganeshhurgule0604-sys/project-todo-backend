import { Injectable, NotFoundException } from '@nestjs/common';
import { TodoRepository } from './todo.repository';
import { CreateTodoDto, TodoDto, TodoListDto } from './todo.dto';
import { ResponseDto, CreateUpdateResponse } from 'src/common/dto';
import { Todo } from './todo.entity';

@Injectable()
export class TodoService {
  constructor(private readonly todoRepo: TodoRepository) {}

  // ✅ CREATE
  async createTodo(
    dto: CreateTodoDto,
  ): Promise<ResponseDto<CreateUpdateResponse>> {
    const result = await this.todoRepo.createTodo(dto);

    return {
      data: { id: result.id, message: 'Todo created successfully' },
      metaData: {},
    };
  }

  // ✅ UPDATE
  async updateTodo(
    id: number,
    dto: CreateTodoDto, // better: UpdateTodoDto
  ): Promise<ResponseDto<CreateUpdateResponse>> {
    const res = await this.todoRepo.updateTodo(id, dto);

    if (res.affected === 0) {
      throw new NotFoundException('Todo not found');
    }

    return {
      data: { id, message: 'Todo updated successfully' },
      metaData: {},
    };
  }

  // ✅ GET BY ID
  async getTodoById(id: number): Promise<ResponseDto<TodoDto>> {
    const result = await this.todoRepo.getTodo(id);

    if (!result) {
      throw new NotFoundException('Todo not found');
    }

    return {
      data: this.mapTodo(result),
      metaData: {},
    };
  }

  // ✅ LIST (FILTER + PAGINATION)
  async getTodoList(dto: TodoListDto): Promise<ResponseDto<TodoDto[]>> {
    const { page = 1, limit = 10 } = dto;

    const [result, count] = await this.todoRepo.getTodoList(dto);

    return {
      data: result.map((r) => this.mapTodo(r)),
      metaData: {
        count,
        page,
        limit,
      },
    };
  }

  // ✅ MAPPER
  private mapTodo(todo: Todo): TodoDto {
    return {
      id: todo.id,
      title: todo.title,
      description: todo.description,
      status: todo.status,
    };
  }
}
