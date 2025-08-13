#!/usr/bin/env node

const { PrismaClient } = require('@prisma/client');

async function testDatabase() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Testing database connection...');
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connection successful');
    
    // Test category count
    const categoryCount = await prisma.category.count();
    console.log(`✅ Categories in database: ${categoryCount}`);
    
    // Test user count
    const userCount = await prisma.user.count();
    console.log(`✅ Users in database: ${userCount}`);
    
    // Test admin user exists
    const adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });
    console.log(`✅ Admin user exists: ${adminUser ? 'Yes' : 'No'}`);
    if (adminUser) {
      console.log(`   - Name: ${adminUser.name}`);
      console.log(`   - Wallet: ${adminUser.walletAddress}`);
    }
    
    // Test platform stats
    const platformStats = await prisma.platformStats.findFirst();
    console.log(`✅ Platform stats initialized: ${platformStats ? 'Yes' : 'No'}`);
    
    console.log('\n🎉 Database integration test completed successfully!');
    
  } catch (error) {
    console.error('❌ Database test failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();