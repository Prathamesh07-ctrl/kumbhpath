import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { GlassPanel } from './glass-panel'
import { FadeIn } from './fade-in'
import { formatCurrency } from '@/lib/booking-config'
import type { TravelPackage } from '@/lib/site-content'

interface PackageCardProps {
  pkg: TravelPackage
  index?: number
}

export function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const bookHref = `/booking?package=${pkg.slug}&tripType=${pkg.tripType}`

  return (
    <FadeIn delay={index * 0.08}>
      <GlassPanel
        variant="accent"
        className="overflow-hidden h-full flex flex-col hover:shadow-2xl transition-shadow"
      >
        <div className="relative h-48 overflow-hidden">
          <Image
            src={pkg.image}
            alt={pkg.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized
          />
          {pkg.badge && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
              {pkg.badge}
            </Badge>
          )}
        </div>
        <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-medium mb-1">
              {pkg.tagline}
            </p>
            <h3 className="text-xl font-bold">{pkg.name}</h3>
            <p className="text-sm text-muted-foreground mt-2">{pkg.description}</p>
          </div>
          <ul className="space-y-2 flex-1">
            {pkg.includes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex items-end justify-between gap-4 pt-2 border-t border-border/60">
            <div>
              <p className="text-xs text-muted-foreground">From</p>
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(pkg.priceFrom)}
              </p>
              <p className="text-xs text-muted-foreground">{pkg.duration}</p>
            </div>
            <Button asChild>
              <Link href={bookHref}>
                Book <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </GlassPanel>
    </FadeIn>
  )
}
