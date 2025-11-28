import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/user.modules';
import { AuthModule } from './auth/auth.module';
import { ExpensesModule } from './expenses/expenses.module';
import { PostService } from './post.service';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, ExpensesModule],
  controllers: [AppController],
  providers: [AppService, PostService],
})
export class AppModule {}
