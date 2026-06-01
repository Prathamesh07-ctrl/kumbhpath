export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/packages', label: 'Packages' },
  { href: '/booking', label: 'Book Ride' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export type DestinationSlug =
  | 'trimbakeshwar-temple'
  | 'panchvati'
  | 'ram-kund'
  | 'sita-gufa'
  | 'pandav-leni'
  | 'anjaneri-hills'

export interface Destination {
  slug: DestinationSlug
  name: string
  description: string
  distance: string
  duration: string
  image: string
  highlights: string[]
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'trimbakeshwar-temple',
    name: 'Trimbakeshwar Temple',
    description:
      'One of the twelve Jyotirlingas, Trimbakeshwar is the spiritual heart of Nashik. Pilgrims visit for darshan, abhishek, and the sacred origin of the Godavari river.',
    distance: '28 km from Nashik city',
    duration: '45–60 min drive',
    image: '/destinations/trimbakeshwar-temple.png',
    highlights: ['Jyotirlinga darshan', 'Godavari origin', 'Morning aarti'],
  },
  {
    slug: 'panchvati',
    name: 'Panchvati',
    description:
      'The legendary grove where Lord Rama, Sita, and Lakshmana lived during exile. Walk the sacred ghats and temples along the Godavari in the heart of Nashik.',
    distance: 'Central Nashik',
    duration: '10–15 min from railway station',
    image: '/destinations/panchvati.png',
    highlights: ['Ramkund proximity', 'Temple circuit', 'Evening aarti'],
  },
  {
    slug: 'ram-kund',
    name: 'Ram Kund',
    description:
      'A holy bathing ghat on the Godavari where pilgrims take a sacred dip during Kumbh. Deeply connected to the Ramayana and Nashik’s spiritual identity.',
    distance: 'Panchvati, Nashik',
    duration: '5 min walk from main ghat',
    image: '/destinations/ram-kund.png',
    highlights: ['Holy dip', 'Kumbh snan', 'Pilgrim hub'],
  },
  {
    slug: 'sita-gufa',
    name: 'Sita Gufa',
    description:
      'The cave where Sita is believed to have stayed, marked by narrow passages and ancient devotion. A must-visit for Ramayana pilgrims in Panchvati.',
    distance: 'Panchvati, Nashik',
    duration: '15 min from Ram Kund',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80',
    highlights: ['Ramayana site', 'Guided visit', 'Photography spots'],
  },
  {
    slug: 'pandav-leni',
    name: 'Pandav Leni',
    description:
      'Ancient Buddhist rock-cut caves overlooking Nashik, dating to the 1st century BCE. Combine spiritual travel with heritage exploration and panoramic views.',
    distance: '8 km from Nashik',
    duration: '20–25 min drive',
    image: '/destinations/pandav-leni.png',
    highlights: ['Heritage caves', 'Sunset views', 'Family friendly'],
  },
  {
    slug: 'anjaneri-hills',
    name: 'Anjaneri Hills',
    description:
      'Birthplace of Hanuman, Anjaneri offers a scenic trek through Sahyadri trails, temple darshan, and breathtaking views of the Nashik valley.',
    distance: '20 km from Nashik',
    duration: '40 min drive + trek',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    highlights: ['Hanuman temple', 'Trekking', 'Valley views'],
  },
]

export type PackageSlug =
  | 'solo-pilgrim'
  | 'couple'
  | 'family'
  | 'senior-citizen'
  | 'vip-darshan'

export interface TravelPackage {
  slug: PackageSlug
  name: string
  tagline: string
  description: string
  priceFrom: number
  duration: string
  image: string
  includes: string[]
  tripType: 'solo' | 'couple' | 'family' | 'friends' | 'senior_citizens'
  badge?: string
}

export const PACKAGES: TravelPackage[] = [
  {
    slug: 'solo-pilgrim',
    name: 'Solo Pilgrim Package',
    tagline: 'Peaceful darshan at your pace',
    description:
      'Curated temple circuit with bike or auto pickup, local guide tips, and flexible timing for solo spiritual travelers.',
    priceFrom: 1499,
    duration: 'Half day',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80',
    includes: ['Pickup & drop', 'Temple route plan', 'Local support line'],
    tripType: 'solo',
    badge: 'Popular',
  },
  {
    slug: 'couple',
    name: 'Couple Package',
    tagline: 'Sacred journey for two',
    description:
      'Comfortable sedan rides, priority darshan slots, and romantic sunset stops at Godavari ghats for couples visiting Nashik.',
    priceFrom: 2499,
    duration: 'Full day',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b8?w=1200&q=80',
    includes: ['Private sedan', '2 temple stops', 'Ghat evening aarti'],
    tripType: 'couple',
  },
  {
    slug: 'family',
    name: 'Family Package',
    tagline: 'Safe travel for the whole family',
    description:
      'Spacious SUV or tempo, child-friendly pacing, and multi-stop itineraries covering Trimbakeshwar, Panchvati, and Pandav Leni.',
    priceFrom: 3999,
    duration: 'Full day',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&q=80',
    includes: ['SUV / Tempo', 'Up to 6 travelers', 'Snacks & water'],
    tripType: 'family',
    badge: 'Best value',
  },
  {
    slug: 'senior-citizen',
    name: 'Senior Citizen Package',
    tagline: 'Comfort-first pilgrimage',
    description:
      'Low-step vehicles, wheelchair assistance on request, shorter walking routes, and rest stops designed for senior pilgrims.',
    priceFrom: 2999,
    duration: 'Half / full day',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80',
    includes: ['Assisted boarding', 'Priority seating', 'Dedicated helpline'],
    tripType: 'senior_citizens',
  },
  {
    slug: 'vip-darshan',
    name: 'VIP Darshan Package',
    tagline: 'Premium Kumbh experience',
    description:
      'VIP queue access, personal coordinator, premium vehicle fleet, and curated darshan windows during peak Kumbh days.',
    priceFrom: 7999,
    duration: 'Custom',
    image: '/destinations/ram-kund.png',
    includes: ['VIP darshan pass', 'Premium SUV', 'Personal coordinator'],
    tripType: 'family',
    badge: 'Premium',
  },
]

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'KumbhPath made our Trimbakeshwar yatra effortless. The driver knew every ghat and temple timing — truly a blessing.',
    rating: 5,
  },
  {
    name: 'Rajesh & Ananya Patil',
    location: 'Pune',
    text: 'We booked the Couple Package for Panchvati and Ram Kund. Clean car, on-time pickup, and zero crowd stress.',
    rating: 5,
  },
  {
    name: 'Vikram Mehta',
    location: 'Ahmedabad',
    text: 'Family package was perfect for our parents and kids. The senior-friendly stops and SUV comfort were excellent.',
    rating: 5,
  },
]

export const HERO_STATS = [
  { value: '50K+', label: 'Pilgrims served' },
  { value: '250+', label: 'Sacred routes' },
  { value: '24/7', label: 'Kumbh support' },
]

export function getDestination(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug)
}

export function getPackage(slug: string): TravelPackage | undefined {
  return PACKAGES.find((p) => p.slug === slug)
}
