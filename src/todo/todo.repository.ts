import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto, TodoListDto } from './todo.dto';

export class TodoRepository {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  // ✅ CREATE
  createTodo(dto: CreateTodoDto) {
    const todo = this.todoRepo.create(dto);
    return this.todoRepo.save(todo);
  }

  // ✅ UPDATE
  updateTodo(id: number, dto: Partial<CreateTodoDto>) {
    return this.todoRepo.update(id, dto);
  }

  // ✅ GET BY ID
  getTodo(id: number) {
    return this.todoRepo.findOneBy({ id });
  }

  // ✅ LIST (FILTER + PAGINATION)
  async getTodoList(dto: TodoListDto) {
    const { title, description, status, page = 1, limit = 10 } = dto;

    const query = this.todoRepo.createQueryBuilder('todo');

    if (title) {
      query.andWhere('todo.title LIKE :title', {
        title: `%${title}%`,
      });
    }

    if (description) {
      query.andWhere('todo.description LIKE :description', {
        description: `%${description}%`,
      });
    }

    if (status) {
      query.andWhere('todo.status = :status', {
        status,
      });
    }

    query.take(limit).skip((page - 1) * limit);

    return query.getManyAndCount();
  }
}
