import { PaginationDto } from 'src/common/dto';
import { TodoStatusEnum } from './todo.enum';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class TodoDto {
  id?: number;

  title?: string;

  description?: string;

  status?: TodoStatusEnum;
}

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(TodoStatusEnum)
  @IsOptional() // default handled in entity
  status?: TodoStatusEnum;
}

export class TodoListDto extends PaginationDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(TodoStatusEnum)
  @IsOptional()
  status?: TodoStatusEnum;
}
