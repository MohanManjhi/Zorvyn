import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // clear existing data
  await prisma.financialRecord.deleteMany();
  await prisma.user.deleteMany();

  const hash = await bcrypt.hash('password123', 10);

  // create users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: hash,
      name: 'Rahul Sharma',
      role: 'admin',
    },
  });

  const analyst = await prisma.user.create({
    data: {
      email: 'analyst@example.com',
      password: hash,
      name: 'Priya Patel',
      role: 'analyst',
    },
  });

  await prisma.user.create({
    data: {
      email: 'viewer@example.com',
      password: hash,
      name: 'Amit Kumar',
      role: 'viewer',
    },
  });

  // sample records
  const records = [
    { amount: 85000, type: 'income', category: 'salary', date: '2026-01-05', description: 'January salary' },
    { amount: 15000, type: 'expense', category: 'rent', date: '2026-01-10', description: 'Office rent' },
    { amount: 3500, type: 'expense', category: 'food', date: '2026-01-12', description: 'Team lunch' },
    { amount: 2200, type: 'expense', category: 'utilities', date: '2026-01-15', description: 'Electricity bill' },
    { amount: 25000, type: 'income', category: 'freelance', date: '2026-01-20', description: 'Client project payment' },
    { amount: 85000, type: 'income', category: 'salary', date: '2026-02-05', description: 'February salary' },
    { amount: 15000, type: 'expense', category: 'rent', date: '2026-02-10', description: 'Office rent' },
    { amount: 8000, type: 'expense', category: 'travel', date: '2026-02-14', description: 'Business trip' },
    { amount: 5000, type: 'expense', category: 'marketing', date: '2026-02-18', description: 'Facebook ads' },
    { amount: 1500, type: 'expense', category: 'subscriptions', date: '2026-02-20', description: 'AWS monthly' },
    { amount: 85000, type: 'income', category: 'salary', date: '2026-03-05', description: 'March salary' },
    { amount: 15000, type: 'expense', category: 'rent', date: '2026-03-10', description: 'Office rent' },
    { amount: 4200, type: 'expense', category: 'food', date: '2026-03-15', description: 'Team dinner' },
    { amount: 30000, type: 'income', category: 'freelance', date: '2026-03-22', description: 'Consulting gig' },
    { amount: 12000, type: 'expense', category: 'marketing', date: '2026-03-25', description: 'Google ads campaign' },
  ];

  for (const r of records) {
    await prisma.financialRecord.create({
      data: {
        ...r,
        date: new Date(r.date),
        createdById: r.type === 'income' ? admin.id : (Math.random() > 0.5 ? admin.id : analyst.id),
      },
    });
  }

  console.log('Seeded:');
  console.log(`  3 users (admin, analyst, viewer)`);
  console.log(`  ${records.length} financial records`);
  console.log('\nLogin credentials (all use same password):');
  console.log('  admin@example.com / password123');
  console.log('  analyst@example.com / password123');
  console.log('  viewer@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
