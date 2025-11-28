import {
  Controller,
  Post,
  UseGuards,
  Body,
  Req,
  Get,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { ExpensesService } from './expenses.service';
import { AuthGuard } from '../auth/auth.guard';
import { CreateExpenseDto } from '../dto/create-expense.dto';
import { UpdateExpenseDto } from '../dto/update-expense.dto';

@ApiTags('Expenses')
@ApiBearerAuth('access-token')
@UseGuards(AuthGuard)
@Controller('expenses')
export class ExpensesController {
  constructor(private expensesService: ExpensesService) {}


  private sanitizeExpense(expense: any) {
    if (!expense) return null;
    return {
      id: expense.id,
      description: expense.description,
      value: expense.value,
      date: expense.date,
      category: expense.category,
      createdAt: expense.createdAt,
      userId: expense.userId,
    };
  }

  @ApiOperation({ summary: 'Create a new expense' })
  @ApiResponse({ status: 201, description: 'Expense created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Post()
  @HttpCode(201)
  async create(@Req() req: any, @Body() dto: CreateExpenseDto) {
    const userId = req.user.userId;
    const expense = await this.expensesService.create(userId, dto);
    return { success: true, data: this.sanitizeExpense(expense) };
  }

  @ApiOperation({ summary: 'Get all expenses for authenticated user' })
  @ApiQuery({
    name: 'period',
    required: false,
    enum: ['week', 'month', '3months'],
    description: 'Filter by period',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date (YYYY-MM-DD)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of expenses retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Get()
  async findAll(
    @Req() req: any,
    @Query('period') period?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const userId = req.user.userId;
    const expenses = await this.expensesService.findAll(userId, {
      period,
      startDate,
      endDate,
    });
    return {
      success: true,
      data: expenses.map((e) => this.sanitizeExpense(e)),
    };
  }

  @ApiOperation({ summary: 'Update an existing expense' })
  @ApiResponse({ status: 200, description: 'Expense updated successfully' })
  @ApiResponse({
    status: 400,
    description: 'Unauthorized or expense not found',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Put(':id')
  @HttpCode(200)
  async update(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateExpenseDto,
  ) {
    const updated = await this.expensesService.update(req.user.userId, id, dto);
    return { success: true, data: this.sanitizeExpense(updated) };
  }

  @ApiOperation({ summary: 'Delete an existing expense' })
  @ApiResponse({ status: 200, description: 'Expense deleted successfully' })
  @ApiResponse({
    status: 400,
    description: 'Unauthorized or expense not found',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Delete(':id')

  async remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const deletedExpense = await this.expensesService.remove(
      req.user.userId,
      id,
    );
    return { success: true, data: this.sanitizeExpense(deletedExpense) };
  }
}
