import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeleteResult, UpdateResult } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './user.dto';

export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  createUser(dto: CreateUserDto): Promise<User> {
    const user = this.userRepo.create(dto);
    return this.userRepo.save(user);
  }

  findByEmail(email: string) {
    return this.userRepo.findOneBy({ email });
  }

  getUser(id: number) {
    return this.userRepo.findOneBy({ id });
  }

  getUsers(): Promise<User[]> {
    return this.userRepo.find();
  }

  updateUser(id: number, dto: Partial<CreateUserDto>): Promise<UpdateResult> {
    return this.userRepo.update(id, dto);
  }

  deleteUser(id: number): Promise<DeleteResult> {
    return this.userRepo.delete(id);
  }
}
