import { PrismaClient } from '@prisma/client'
import "dotenv/config";

const prisma = new PrismaClient()

async function main() {
  const result = await prisma.$queryRaw`SELECT current_database();`
  console.log(result)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
