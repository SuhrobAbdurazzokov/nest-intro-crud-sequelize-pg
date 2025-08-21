import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserModel } from 'src/model/user.model';
import { CreateUserDto } from 'src/dto/create-user.dto';

@Controller('users')
export class UserService {
  constructor(
    @InjectModel(UserModel)
    private readonly userRepository: typeof UserModel,
  ) {}
  async create(@Body() body: CreateUserDto): Promise<UserModel> {
    return this.userRepository.create(body as any);
  }

  async getAll() {
    return this.userRepository.findAll();
  }

  async getById(id: string) {
    const user = await this.userRepository.findByPk(id);
    if (!user) {
      throw new NotFoundException(`User not found by id: ${id}`);
    }

    return user;
  }

  async update(body: object, id: string) {
    const [count, [updatedUser]] = await this.userRepository.update(body, {
      where: { id },
      returning: true,
    });

    if (count === 0) {
      throw new NotFoundException(`User not found by id: ${id}`);
    }

    return updatedUser;
  }

  async delete(id: string) {
    await this.userRepository.destroy({ where: { id } });
    return {};
  }
}
