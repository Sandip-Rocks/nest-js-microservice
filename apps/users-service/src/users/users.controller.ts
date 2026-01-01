import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller('users')
export class UsersController {
  @MessagePattern('create_user')
  createUser(data: any) {
    return { status: 'User created', data };
  }
}
