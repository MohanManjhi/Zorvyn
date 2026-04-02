import prisma from '../../config/db';
import { AppError } from '../../utils/errors';

const VALID_TYPES = ['income', 'expense'];

interface RecordFilters {
  type?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  page: number;
  limit: number;
}

export async function createRecord(data: {
  amount: number;
  type: string;
  category: string;
  date: string;
  description?: string;
  createdById: string;
}) {
  if (!VALID_TYPES.includes(data.type)) {
    throw new AppError('Type must be either "income" or "expense"', 400);
  }

  const record = await prisma.financialRecord.create({
    data: {
      amount: data.amount,
      type: data.type,
      category: data.category.toLowerCase(),
      date: new Date(data.date),
      description: data.description,
      createdById: data.createdById,
    },
  });

  return record;
}

export async function getRecords(filters: RecordFilters) {
  const { page, limit } = filters;
  const skip = (page - 1) * limit;

  // build where clause dynamically
  const where: any = { isDeleted: false };

  if (filters.type) {
    if (!VALID_TYPES.includes(filters.type)) {
      throw new AppError('Invalid type filter. Use "income" or "expense"', 400);
    }
    where.type = filters.type;
  }

  if (filters.category) {
    where.category = filters.category.toLowerCase();
  }

  if (filters.startDate || filters.endDate) {
    where.date = {};
    if (filters.startDate) where.date.gte = new Date(filters.startDate);
    if (filters.endDate) where.date.lte = new Date(filters.endDate);
  }

  const [records, total] = await Promise.all([
    prisma.financialRecord.findMany({
      where,
      skip,
      take: limit,
      orderBy: { date: 'desc' },
      include: { createdBy: { select: { id: true, name: true, email: true } } },
    }),
    prisma.financialRecord.count({ where }),
  ]);

  return {
    records,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getRecordById(id: string) {
  const record = await prisma.financialRecord.findFirst({
    where: { id, isDeleted: false },
    include: { createdBy: { select: { id: true, name: true, email: true } } },
  });

  if (!record) {
    throw new AppError('Record not found', 404);
  }

  return record;
}

export async function updateRecord(id: string, data: {
  amount?: number;
  type?: string;
  category?: string;
  date?: string;
  description?: string;
}) {
  const record = await prisma.financialRecord.findFirst({
    where: { id, isDeleted: false },
  });

  if (!record) {
    throw new AppError('Record not found', 404);
  }

  if (data.type && !VALID_TYPES.includes(data.type)) {
    throw new AppError('Type must be either "income" or "expense"', 400);
  }

  const updateData: any = { ...data };
  if (data.category) updateData.category = data.category.toLowerCase();
  if (data.date) updateData.date = new Date(data.date);

  return prisma.financialRecord.update({
    where: { id },
    data: updateData,
  });
}

export async function softDeleteRecord(id: string) {
  const record = await prisma.financialRecord.findFirst({
    where: { id, isDeleted: false },
  });

  if (!record) {
    throw new AppError('Record not found', 404);
  }

  await prisma.financialRecord.update({
    where: { id },
    data: { isDeleted: true },
  });
}
