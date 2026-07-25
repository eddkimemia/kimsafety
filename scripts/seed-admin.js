const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2] || 'admin@kimsafety.co.ke';
  const password = process.argv[3] || 'Admin123!';
  const name = process.argv[4] || 'KimSafety Admin';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    await prisma.user.update({
      where: { email },
      data: { role: 'admin', password: await bcrypt.hash(password, 12) },
    });
    console.log(`Updated ${email} to admin role`);
  } else {
    await prisma.user.create({
      data: { name, email, password: await bcrypt.hash(password, 12), role: 'admin' },
    });
    console.log(`Created admin user: ${email}`);
  }
  console.log(`Sign in at /admin/login with:
  Email:    ${email}
  Password: ${password}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
