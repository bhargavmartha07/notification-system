import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
console.log(`[Prisma] Initializing with connection string: ${connectionString ? 'DEFINED' : 'UNDEFINED'}`);

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter } as any);

prisma.$connect()
    .then(() => console.log('[Prisma] Successfully connected to database'))
    .catch((err) => console.error('[Prisma] Failed to connect to database:', err));

export default prisma;
export { prisma };
