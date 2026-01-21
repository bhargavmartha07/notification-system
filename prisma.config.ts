import { defineConfig, env } from "prisma/config";
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    schema: "prisma/schema.prisma",
    datasource: {
        url: process.env.DATABASE_URL || "postgresql://user:password@localhost:5433/notification_db?schema=public",
    },
});
