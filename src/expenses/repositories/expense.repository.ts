import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from 'generated/prisma/client';

@Injectable()
export class ExpenseRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.ExpenseCreateInput) {
    return this.prisma.expense.create({ data });
  }

  findMany(where: Prisma.ExpenseWhereInput) {
    return this.prisma.expense.findMany({ where });
  }

  findUnique(where: Prisma.ExpenseWhereUniqueInput) {
    return this.prisma.expense.findUnique({ where });
  }

  update(
    where: Prisma.ExpenseWhereUniqueInput,
    data: Prisma.ExpenseUpdateInput,
  ) {
    return this.prisma.expense.update({ where, data });
  }

  delete(where: Prisma.ExpenseWhereUniqueInput) {
    return this.prisma.expense.delete({ where });
  }
}
