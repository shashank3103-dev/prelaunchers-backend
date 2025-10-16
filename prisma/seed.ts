import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@prelaunchers.local';
  const existing = await prisma.user.findUnique({ where: { email: adminEmail }});
  if (!existing) {
    const password = await bcrypt.hash('Admin@123', 10);
    await prisma.user.create({
      data: { email: adminEmail, password, role: Role.ADMIN }
    });
    console.log('Seeded admin:', adminEmail);
  } else {
    console.log('Admin already exists');
  }
}
main().finally(async ()=> prisma.$disconnect());
