import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Mapping products to relevant pharmacy-themed placeholder images
// Using picsum.photos with seed for consistent images per product
function getImageUrl(slug: string, name: string): string {
  const seed = slug;

  // Group by category context for somewhat relevant images
  const lower = name.toLowerCase();
  if (lower.includes('capsule') || lower.includes('tablet') || lower.includes('pill')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('syrup') || lower.includes('suspension') || lower.includes('linctus')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('cream') || lower.includes('gel') || lower.includes('ointment')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('device') || lower.includes('monitor') || lower.includes('thermometer') || lower.includes('oximeter') || lower.includes('nebulizer')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('mask') || lower.includes('kit') || lower.includes('bandage')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('drop') || lower.includes('spray')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('condom') || lower.includes('lubricant')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }
  if (lower.includes('wipe') || lower.includes('jelly')) {
    return `https://picsum.photos/seed/${seed}/400/400`;
  }

  return `https://picsum.photos/seed/${seed}/400/400`;
}

async function main() {
  console.log('Checking for products without images...');

  const products = await prisma.product.findMany({
    where: { image: null },
  });

  console.log(`Found ${products.length} products without images\n`);

  if (products.length === 0) {
    console.log('All products already have images!');
    await prisma.$disconnect();
    return;
  }

  for (const p of products) {
    const imageUrl = getImageUrl(p.slug, p.name);
    await prisma.product.update({
      where: { id: p.id },
      data: { image: imageUrl },
    });
    console.log(`  ✓ ${p.name} → ${imageUrl}`);
  }

  console.log(`\n✅ Updated ${products.length} products with images`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error('❌ Error:', e);
  process.exit(1);
});
