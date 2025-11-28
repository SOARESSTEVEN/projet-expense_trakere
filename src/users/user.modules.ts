import { Module } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserService } from './user.services';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [UsersService, UserService],
  exports: [UsersService, UserService],
})
export class UsersModule {}
