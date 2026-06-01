import { PageShell } from '@/components/site/page-shell'
import { PackageCard } from '@/components/site/package-card'
import { FadeIn } from '@/components/site/fade-in'
import { PACKAGES } from '@/lib/site-content'

export const metadata = {
  title: 'Packages | KumbhPath',
  description: 'Pilgrim packages for Nashik Kumbh — Solo, Couple, Family, Senior Citizen, and VIP Darshan.',
}

export default function PackagesPage() {
  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Curated for every pilgrim
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">
            Spiritual Packages
          </h1>
          <p className="text-muted-foreground text-lg">
            Transparent pricing, comfortable vehicles, and routes designed for
            Kumbh Mela 2027 in Nashik.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {PACKAGES.map((pkg, index) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={index} />
          ))}
        </div>
      </div>
    </PageShell>
  )
}
