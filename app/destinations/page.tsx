import { PageShell } from '@/components/site/page-shell'
import { DestinationCard } from '@/components/site/destination-card'
import { FadeIn } from '@/components/site/fade-in'
import { DESTINATIONS } from '@/lib/site-content'

export const metadata = {
  title: 'Destinations | KumbhPath',
  description: 'Sacred Nashik destinations for Kumbh Mela 2027 — Trimbakeshwar, Panchvati, Ram Kund, and more.',
}

export default function DestinationsPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Sacred Nashik
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">
            Explore Destinations
          </h1>
          <p className="text-muted-foreground text-lg">
            From Jyotirlinga darshan at Trimbakeshwar to the ghats of Panchvati —
            book curated trips to every holy site.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DESTINATIONS.map((destination, index) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </PageShell>
  )
}
