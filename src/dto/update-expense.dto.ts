import {
  IsNumber,
  IsDateString,
  IsOptional,
  IsNotEmpty,
  IsEnum,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { Category } from 'generated/prisma/enums';

export class UpdateExpenseDto {
  @IsOptional()
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  description?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  value?: number;

  @IsOptional()
  @IsDateString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  date?: string;

  @IsOptional()
  @IsEnum(Category)
  category?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  userId?: number;
}
