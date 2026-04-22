import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { UserRepository } from './user.repository';
import { CreateUserDto, UpdateUserDto, UserDto } from './user.dto';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(private readonly userRepo: UserRepository) {}

  async createUser(dto: CreateUserDto) {
    if (!dto.email) {
      throw new NotFoundException('Email is required');
    }
    const existing = await this.userRepo.findByEmail(dto.email);

    if (existing) {
      throw new ConflictException('Email already exists');
    }

    const user = await this.userRepo.createUser(dto);
    return this.mapUser(user);
  }

  async getUser(id: number) {
    const user = await this.userRepo.getUser(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.mapUser(user);
  }

  async getUsers() {
    const users = await this.userRepo.getUsers();
    if (users == null) {
      return;
    }
    return users.map((u) => this.mapUser(u));
  }

  async updateUser(id: number, dto: UpdateUserDto) {
    const res = await this.userRepo.updateUser(id, dto);

    if (res.affected === 0) {
      throw new NotFoundException('User not found');
    }

    return { id, message: 'User updated successfully' };
  }

  async deleteUser(id: number) {
    const res = await this.userRepo.deleteUser(id);

    if (res.affected === 0) {
      throw new NotFoundException('User not found');
    }

    return { id, message: 'User deleted successfully' };
  }

  private mapUser(user: User): UserDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
