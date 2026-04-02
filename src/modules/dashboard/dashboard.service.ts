import prisma from '../../config/db';

const NOT_DELETED = { isDeleted: false };

export async function getSummary() {
  const records = await prisma.financialRecord.findMany({
    where: NOT_DELETED,
    select: { amount: true, type: true },
  });

  let totalIncome = 0;
  let totalExpense = 0;

  for (const r of records) {
    if (r.type === 'income') totalIncome += r.amount;
    else totalExpense += r.amount;
  }

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    totalRecords: records.length,
  };
}

export async function getCategoryBreakdown() {
  const records = await prisma.financialRecord.findMany({
    where: NOT_DELETED,
    select: { amount: true, type: true, category: true },
  });

  // group by category and type
  const breakdown: Record<string, { income: number; expense: number; net: number }> = {};

  for (const r of records) {
    if (!breakdown[r.category]) {
      breakdown[r.category] = { income: 0, expense: 0, net: 0 };
    }

    if (r.type === 'income') {
      breakdown[r.category].income += r.amount;
    } else {
      breakdown[r.category].expense += r.amount;
    }
    breakdown[r.category].net = breakdown[r.category].income - breakdown[r.category].expense;
  }

  return breakdown;
}

export async function getMonthlyTrends() {
  const records = await prisma.financialRecord.findMany({
    where: NOT_DELETED,
    select: { amount: true, type: true, date: true },
    orderBy: { date: 'asc' },
  });

  const trends: Record<string, { income: number; expense: number; net: number }> = {};

  for (const r of records) {
    const d = new Date(r.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

    if (!trends[key]) {
      trends[key] = { income: 0, expense: 0, net: 0 };
    }

    if (r.type === 'income') {
      trends[key].income += r.amount;
    } else {
      trends[key].expense += r.amount;
    }
    trends[key].net = trends[key].income - trends[key].expense;
  }

  // convert to sorted array
  return Object.entries(trends)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({ month, ...data }));
}

export async function getRecentActivity(limit = 10) {
  const records = await prisma.financialRecord.findMany({
    where: NOT_DELETED,
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: { createdBy: { select: { id: true, name: true } } },
  });

  return records;
}
