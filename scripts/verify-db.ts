import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('\n=== DATABASE VERIFICATION ===\n')

  try {
    // Check User table
    const userCount = await prisma.user.count()
    console.log(`✅ User table exists: ${userCount} users`)

    // Check Booking table
    const bookingCount = await prisma.booking.count()
    console.log(`✅ Booking table exists: ${bookingCount} bookings`)

    // Check TourPackage table
    const packageCount = await prisma.tourPackage.count()
    console.log(`✅ TourPackage table exists: ${packageCount} packages`)

    // Check Attraction table
    const attractionCount = await prisma.attraction.count()
    console.log(`✅ Attraction table exists: ${attractionCount} attractions`)

    // Check other tables
    const driverCount = await prisma.driver.count()
    console.log(`✅ Driver table exists: ${driverCount} drivers`)

    const tourBookingCount = await prisma.tourBooking.count()
    console.log(`✅ TourBooking table exists: ${tourBookingCount} tour bookings`)

    const paymentCount = await prisma.payment.count()
    console.log(`✅ Payment table exists: ${paymentCount} payments`)

    const reviewCount = await prisma.review.count()
    console.log(`✅ Review table exists: ${reviewCount} reviews`)

    const notificationCount = await prisma.notification.count()
    console.log(`✅ Notification table exists: ${notificationCount} notifications`)

    console.log('\n=== ALL TABLES VERIFIED ===\n')
  } catch (error) {
    console.error('❌ Database verification failed:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
