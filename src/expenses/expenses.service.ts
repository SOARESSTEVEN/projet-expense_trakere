import {
  Injectable,
  Logger,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateExpenseDto } from '../dto/create-expense.dto';
import { UpdateExpenseDto } from '../dto/update-expense.dto';
import { ExpenseRepository } from './repositories/expense.repository';
import { buildDateRangeFilter } from './helpers/expense.helpers';
import { Prisma } from 'generated/prisma/client';

@Injectable()
export class ExpensesService {
  private readonly logger = new Logger(ExpensesService.name);

  constructor(private repo: ExpenseRepository) {}

  async create(userId: number, dto: CreateExpenseDto) {
    this.logger.log(`Creating expense for user ${userId}`);
    try {
      const data: Prisma.ExpenseCreateInput = {
        description: dto.description.trim(),
        value: dto.value,
        date: new Date(dto.date),
        category: dto.category as any,
        user: { connect: { id: userId } } as any,
      };
      return await this.repo.create(data);
    } catch (err) {
      this.logger.error('Failed creating expense: ' + String(err));
      throw new InternalServerErrorException('Failed creating expense');
    }
  }

  async findAll(
    userId: number,
    filters?: { period?: string; startDate?: string; endDate?: string },
  ) {
    this.logger.debug(`Fetching all expenses for user ${userId}`);
    try {
      const dateFilter = buildDateRangeFilter(filters);
      const where: Prisma.ExpenseWhereInput = {
        userId,
        ...(dateFilter || {}),
      } as Prisma.ExpenseWhereInput;
      return await this.repo.findMany(where);
    } catch (err) {
      this.logger.error('Failed fetching expenses: ' + String(err));
      throw new InternalServerErrorException('Failed fetching expenses');
    }
  }

  async findOne(id: number) {
    const expense = await this.repo.findUnique({ id });
    if (!expense) throw new NotFoundException('Expense not found');
    return expense;
  }

  async update(userId: number, id: number, dto: UpdateExpenseDto) {
    this.logger.log(`Updating expense ${id} for user ${userId}`);
    const expense = await this.repo.findUnique({ id });
    if (!expense) throw new NotFoundException('Expense not found');
    if (expense.userId !== userId) throw new ForbiddenException('Not allowed');

    const data: Prisma.ExpenseUpdateInput = {} as Prisma.ExpenseUpdateInput;
    if (dto.description !== undefined)
      data.description = dto.description.trim();
    if (dto.value !== undefined) data.value = dto.value;
    if (dto.date !== undefined) data.date = new Date(dto.date);
    if (dto.category !== undefined) data.category = dto.category as any;
    if (dto.userId !== undefined)
      data.user = { connect: { id: dto.userId } } as any;

    try {
      return await this.repo.update({ id }, data);
    } catch (err) {
      this.logger.error('Failed updating expense: ' + String(err));
      throw new BadRequestException('Failed to update expense');
    }
  }

  async remove(userId: number, id: number) {
    this.logger.log(`Deleting expense ${id} for user ${userId}`);
    const expense = await this.repo.findUnique({ id });
    if (!expense) throw new NotFoundException('Expense not found');
    if (expense.userId !== userId) throw new ForbiddenException('Not allowed');
    try {
      return await this.repo.delete({ id });
    } catch (err) {
      this.logger.error('Failed deleting expense: ' + String(err));
      throw new BadRequestException('Failed to delete expense');
    }
  }
}
