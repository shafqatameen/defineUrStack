import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { env } from '@/lib/env'

const connectionString = env.DATABASE_URL

const prismaClientSingleton = () => {
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
  mockBlueprintStorage: Record<string, any>;
} & typeof global;

export const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()
export const mockBlueprintStorage = globalThis.mockBlueprintStorage ?? {}

if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma
  globalThis.mockBlueprintStorage = mockBlueprintStorage
}
