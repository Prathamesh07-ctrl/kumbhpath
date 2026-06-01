import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Seed 6 Nashik Tour Packages
  const tourPackages = [
    {
      name: 'Trimbakeshwar Spiritual Tour',
      slug: 'trimbakeshwar-spiritual-tour',
      category: 'SPIRITUAL',
      description: {
        overview: 'Visit one of the 12 Jyotirlingas and experience deep spirituality at the ancient Trimbakeshwar Temple.',
        itinerary: [
          'Pickup from Nashik city',
          'Visit Trimbakeshwar Temple',
          'Kushavart Kund darshan',
          'Local lunch (optional)',
          'Return to Nashik'
        ]
      },
      highlights: [
        'Trimbakeshwar Jyotirlinga Temple',
        'Kushavart Kund - sacred spring',
        'Brahmagiri Hill views',
        'Traditional rituals and aarti'
      ],
      inclusions: [
        'Air-conditioned transport',
        'Experienced guide',
        'Temple entry fees',
        'Bottled water'
      ],
      pricePerPerson: 799,
      images: [
        '/packages/trimbakeshwar-1.jpg',
        '/packages/trimbakeshwar-2.jpg'
      ],
      isActive: true,
      isFeatured: true,
      duration: '6 hours'
    },
    {
      name: 'Panchvati & Ram Kund Walk',
      slug: 'panchvati-ram-kund-walk',
      category: 'SPIRITUAL',
      description: {
        overview: 'Walk through the sacred Panchvati area where Lord Ram spent his exile, and take a holy dip at Ram Kund.',
        itinerary: [
          'Meeting point at Panchvati',
          'Ram Kund holy dip',
          'Sita Gufa (cave) visit',
          'Kapileshwar Temple',
          'Sundarnarayan Temple',
          'Return with blessings'
        ]
      },
      highlights: [
        'Ram Kund - sacred bathing ghat',
        'Panchvati - land of five banyan trees',
        'Sita Gufa cave',
        'Ancient temples'
      ],
      inclusions: [
        'Walking tour guide',
        'Temple donations included',
        'Prasad packets',
        'Photo opportunities'
      ],
      pricePerPerson: 499,
      images: [
        '/packages/panchvati-1.jpg',
        '/packages/panchvati-2.jpg'
      ],
      isActive: true,
      isFeatured: true,
      duration: '4 hours'
    },
    {
      name: 'Nashik Wine Country Day Tour',
      slug: 'nashik-wine-country-day-tour',
      category: 'WINE',
      description: {
        overview: 'Explore India\'s wine capital with visits to Sula Vineyards, York Winery, and other premium wineries.',
        itinerary: [
          'Pickup from Nashik',
          'Sula Vineyards tour and tasting',
          'York Winery visit',
          'Gourmet lunch at Soma',
          'Vallonne Vineyards (optional)',
          'Return with wine bottles'
        ]
      },
      highlights: [
        'Sula Vineyards - India\'s largest winery',
        'Wine tasting sessions',
        'Vineyard walks',
        'Gourmet dining experience'
      ],
      inclusions: [
        'Air-conditioned transport',
        'Wine tasting fees',
        'Gourmet lunch',
        'Winery entry fees',
        'One complimentary wine bottle'
      ],
      pricePerPerson: 1499,
      images: [
        '/packages/wine-tour-1.jpg',
        '/packages/wine-tour-2.jpg'
      ],
      isActive: true,
      isFeatured: true,
      duration: '8 hours'
    },
    {
      name: 'Kumbh Mela Shahi Snan Experience',
      slug: 'kumbh-mela-shahi-snan',
      category: 'FESTIVAL',
      description: {
        overview: 'Experience the grand Shahi Snan (royal bath) ceremony during Kumbh Mela with VIP access and guided spiritual journey.',
        itinerary: [
          'Early morning pickup (4 AM)',
          'VIP access to Shahi Snan area',
          'Holy dip at Ram Kund',
          'Akhara visits',
          'Breakfast at Kumbh camp',
          'Sadhu interactions',
          'Return with spiritual fulfillment'
        ]
      },
      highlights: [
        'VIP Shahi Snan access',
        'Naga Sadhu processions',
        'Akhara ceremonies',
        'Massive pilgrim gatherings'
      ],
      inclusions: [
        'VIP passes',
        'Early morning transport',
        'Breakfast and refreshments',
        'Expert Kumbh guide',
        'Security escort'
      ],
      pricePerPerson: 999,
      images: [
        '/packages/kumbh-shahi-1.jpg',
        '/packages/kumbh-shahi-2.jpg'
      ],
      isActive: true,
      isFeatured: true,
      duration: 'Full day (10-12 hours)'
    },
    {
      name: 'Pandavleni Caves Heritage Tour',
      slug: 'pandavleni-caves-heritage-tour',
      category: 'HERITAGE',
      description: {
        overview: 'Explore 2000-year-old Buddhist caves carved into mountainside with stunning city views.',
        itinerary: [
          'Pickup from Nashik',
          'Pandavleni Caves exploration',
          'Buddhist monastery remains',
          'Panoramic city views',
          'Local historical museum',
          'Return'
        ]
      },
      highlights: [
        '24 ancient Buddhist caves',
        'Intricate rock-cut architecture',
        'Panoramic Nashik views',
        'Historical inscriptions'
      ],
      inclusions: [
        'Air-conditioned transport',
        'Entry tickets',
        'Heritage guide',
        'Refreshments'
      ],
      pricePerPerson: 699,
      images: [
        '/packages/pandavleni-1.jpg',
        '/packages/pandavleni-2.jpg'
      ],
      isActive: true,
      isFeatured: false,
      duration: '5 hours'
    },
    {
      name: 'Godavari Ghat Sunrise Aarti',
      slug: 'godavari-ghat-sunrise-aarti',
      category: 'SPIRITUAL',
      description: {
        overview: 'Witness the mesmerizing sunrise aarti on the banks of Godavari River - a spiritual awakening experience.',
        itinerary: [
          'Early morning pickup (5 AM)',
          'Arrive at Ram Kund ghat',
          'Participate in sunrise aarti',
          'Holy dip opportunity',
          'Breakfast at nearby restaurant',
          'Return'
        ]
      },
      highlights: [
        'Sunrise aarti ceremony',
        'Godavari River ghats',
        'Traditional priests',
        'Peaceful morning atmosphere'
      ],
      inclusions: [
        'Early morning transport',
        'Aarti participation fees',
        'Breakfast',
        'Puja thali'
      ],
      pricePerPerson: 299,
      images: [
        '/packages/sunrise-aarti-1.jpg',
        '/packages/sunrise-aarti-2.jpg'
      ],
      isActive: true,
      isFeatured: false,
      duration: '2 hours'
    }
  ]

  for (const pkg of tourPackages) {
    await prisma.tourPackage.upsert({
      where: { slug: pkg.slug },
      update: pkg,
      create: pkg
    })
  }
  console.log(`✅ Created ${tourPackages.length} tour packages`)

  // Seed 10 Nashik Attractions with real GPS coordinates
  const attractions = [
    {
      name: 'Trimbakeshwar Temple',
      type: 'TEMPLE',
      description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva, featuring unique three-faced linga representing Brahma, Vishnu, and Mahesh.',
      lat: 20.0064,
      lng: 73.5419,
      openingTime: '05:00',
      closingTime: '21:00',
      crowdLevel: 'HIGH',
      audioGuideUrl: null,
      images: ['/attractions/trimbakeshwar-1.jpg']
    },
    {
      name: 'Ram Ghat',
      type: 'GHAT',
      description: 'Sacred bathing ghat on Godavari River where pilgrims take holy dips, especially during Kumbh Mela.',
      lat: 20.0056,
      lng: 73.7863,
      openingTime: '04:00',
      closingTime: '22:00',
      crowdLevel: 'CRITICAL',
      audioGuideUrl: null,
      images: ['/attractions/ram-ghat-1.jpg']
    },
    {
      name: 'Panchvati',
      type: 'TEMPLE',
      description: 'Ancient sacred grove where Lord Ram, Sita, and Lakshman stayed during exile. Features five banyan trees and multiple temples.',
      lat: 20.0089,
      lng: 73.7851,
      openingTime: '06:00',
      closingTime: '20:00',
      crowdLevel: 'MODERATE',
      audioGuideUrl: null,
      images: ['/attractions/panchvati-1.jpg']
    },
    {
      name: 'Saptashringi Devi Temple',
      type: 'TEMPLE',
      description: 'One of the 51 Shakti Peethas located atop seven mountain peaks, offering breathtaking views and spiritual significance.',
      lat: 20.3833,
      lng: 73.8167,
      openingTime: '05:30',
      closingTime: '20:30',
      crowdLevel: 'HIGH',
      audioGuideUrl: null,
      images: ['/attractions/saptashringi-1.jpg']
    },
    {
      name: 'Pandavleni Caves',
      type: 'MONUMENT',
      description: '2000-year-old Buddhist caves carved into mountainside, featuring intricate rock-cut architecture and panoramic city views.',
      lat: 20.0167,
      lng: 73.7833,
      openingTime: '08:00',
      closingTime: '18:00',
      crowdLevel: 'LOW',
      audioGuideUrl: null,
      images: ['/attractions/pandavleni-1.jpg']
    },
    {
      name: 'Coin Museum',
      type: 'MONUMENT',
      description: 'Unique museum showcasing India\'s numismatic history with over 10,000 coins from ancient to modern times.',
      lat: 20.0125,
      lng: 73.7889,
      openingTime: '10:00',
      closingTime: '17:00',
      crowdLevel: 'LOW',
      audioGuideUrl: null,
      images: ['/attractions/coin-museum-1.jpg']
    },
    {
      name: 'Sula Vineyards',
      type: 'NATURE',
      description: 'India\'s largest and most awarded winery offering tours, wine tasting, gourmet dining, and beautiful vineyard views.',
      lat: 20.0667,
      lng: 73.6833,
      openingTime: '11:30',
      closingTime: '23:00',
      crowdLevel: 'MODERATE',
      audioGuideUrl: null,
      images: ['/attractions/sula-1.jpg']
    },
    {
      name: 'Dugarwadi Waterfall',
      type: 'NATURE',
      description: 'Scenic waterfall located in the Western Ghats, best visited during monsoon season (July-September).',
      lat: 20.0833,
      lng: 73.7500,
      openingTime: '06:00',
      closingTime: '18:00',
      crowdLevel: 'MODERATE',
      audioGuideUrl: null,
      images: ['/attractions/dugarwadi-1.jpg']
    },
    {
      name: 'Muktidham Temple',
      type: 'TEMPLE',
      description: 'Beautiful marble temple complex dedicated to various Hindu deities, known for peaceful atmosphere and architecture.',
      lat: 20.0139,
      lng: 73.7917,
      openingTime: '06:00',
      closingTime: '21:00',
      crowdLevel: 'LOW',
      audioGuideUrl: null,
      images: ['/attractions/muktidham-1.jpg']
    },
    {
      name: 'Someshwar Waterfall',
      type: 'NATURE',
      description: 'Hidden gem waterfall near Nashik, surrounded by lush greenery - perfect for nature lovers and photographers.',
      lat: 20.0500,
      lng: 73.7333,
      openingTime: '07:00',
      closingTime: '17:00',
      crowdLevel: 'LOW',
      audioGuideUrl: null,
      images: ['/attractions/someshwar-1.jpg']
    }
  ]

  for (const attraction of attractions) {
    await prisma.attraction.upsert({
      where: { name: attraction.name },
      update: attraction,
      create: attraction
    })
  }
  console.log(`✅ Created ${attractions.length} attractions`)

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
