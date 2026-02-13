import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma";

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

declare global {
    var prismaDb: PrismaClient | undefined;
}

export const db = globalThis.prismaDb || new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalThis.prismaDb = db;
