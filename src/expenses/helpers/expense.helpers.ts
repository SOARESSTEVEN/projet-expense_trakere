import { Prisma } from 'generated/prisma/client';

export function buildDateRangeFilter(filters?: {
  period?: string;
  startDate?: string;
  endDate?: string;
}): Prisma.ExpenseWhereInput | undefined {
  if (!filters) return undefined;

  const now = new Date();
  if (filters.period) {
    const startDate = new Date();
    if (filters.period === 'week') {
      startDate.setDate(startDate.getDate() - 7);
    } else if (filters.period === 'month') {
      startDate.setMonth(startDate.getMonth() - 1);
    } else if (filters.period === '3months') {
      startDate.setMonth(startDate.getMonth() - 3);
    }
    return { date: { gte: startDate, lte: now } };
  }

  if (filters.startDate || filters.endDate) {
    const range: any = {};
    if (filters.startDate) {
      range.gte = new Date(filters.startDate);
    }
    if (filters.endDate) {
      const endDate = new Date(filters.endDate);
      endDate.setHours(23, 59, 59, 999);
      range.lte = endDate;
    }
    return { date: range } as Prisma.ExpenseWhereInput;
  }

  return undefined;
}
