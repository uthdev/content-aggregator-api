import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

  async create(dto: CreateUserDto) {
    const exists = await this.userModel.exists({ username: dto.username });
    if (exists) {
      throw new ConflictException('Username already exists');
    }
    return this.userModel.create({ username: dto.username, interests: dto.interests ?? [] });
  }

  async findById(id: string) {
    return this.userModel.findById(id).lean().exec();
  }

  async findByUsername(username: string) {
    return this.userModel.findOne({ username }).lean().exec();
  }
}