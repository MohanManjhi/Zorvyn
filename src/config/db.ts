import { PrismaClient } from '@prisma/client';

// single instance across the app, avoid creating new clients on every import
const prisma = new PrismaClient();

export default prisma;
