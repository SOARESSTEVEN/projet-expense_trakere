import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  Min,
  Max,
  Length,
  IsOptional,
  IsEnum,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { Category } from 'generated/prisma/enums';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({
    example: 'Compras no supermercado',
    description: 'Expense description',
  })
  @IsNotEmpty({ message: 'Descricao e obrigatoria' })
  @Length(3, 255, { message: 'Descricao deve ter entre 3 e 255 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  description!: string;

  @ApiProperty({ example: 45.5, description: 'Expense value' })
  @IsNumber({}, { message: 'Valor deve ser um numero' })
  @Type(() => Number)
  @Min(0.01, { message: 'Valor deve ser maior que 0' })
  @Max(999999.99, { message: 'Valor nao pode ultrapassar 999.999,99' })
  value!: number;

  @ApiProperty({
    example: '2025-11-20',
    description: 'Date in ISO 8601 format',
  })
  @IsDateString({}, { message: 'Data deve estar em formato ISO 8601' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  date!: string;

  @ApiProperty({
    example: 'GROCERIES',
    enum: [
      'GROCERIES',
      'LEISURE',
      'ELECTRONICS',
      'UTILITIES',
      'CLOTHING',
      'HEALTH',
      'OTHERS',
    ],
    description: 'Expense category',
  })
  @IsEnum(Category, { message: 'Categoria nao permitida' })
  category!: string;

  @ApiProperty({ example: 1, description: 'User ID' })
  @IsOptional()
  @IsNumber({}, { message: 'userId deve ser um numero' })
  @Min(1, { message: 'userId deve ser maior que 0' })
  userId?: number;
}
