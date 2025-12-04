// test-connection.js
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
})

async function main() {
  console.log('Testing Prisma connection...')
  
  try {
    // Test 1: Raw query
    const result = await prisma.$queryRaw`SELECT version()`
    console.log('✅ PostgreSQL version:', result[0].version)
    
    // Test 2: Count users
    const count = await prisma.user.count()
    console.log(`✅ User count: ${count}`)
    
    // Test 3: List tables
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `
    console.log('✅ Tables:', tables.map(t => t.table_name))
    
  } catch (error) {
    console.error('❌ Error:', error.message)
    console.error('Full error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()