import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const email = 'tiwariprathmesh28@gmail.com'
  
  console.log('🔍 Finding user:', email)
  
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    console.log('❌ User not found')
    return
  }

  console.log('✅ Found user:', user.name, user.email)
  console.log('📝 Current role:', user.role)

  console.log('⬆️  Updating role to ADMIN...')
  
  const updatedUser = await prisma.user.update({
    where: { email },
    data: { role: 'ADMIN' },
  })

  console.log('✅ Role updated successfully!')
  console.log('📊 User details:')
  console.log('  - Name:', updatedUser.name)
  console.log('  - Email:', updatedUser.email)
  console.log('  - Role:', updatedUser.role)
  console.log('  - Auth Provider:', updatedUser.authProvider)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
