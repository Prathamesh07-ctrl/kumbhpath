import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassPanel } from './glass-panel'
import { FadeIn } from './fade-in'
import type { Destination } from '@/lib/site-content'

interface DestinationCardProps {
  destination: Destination
  index?: number
}

export function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  const bookHref = `/booking?destination=${destination.slug}&destinationName=${encodeURIComponent(destination.name)}`

  return (
    <FadeIn delay={index * 0.08}>
      <GlassPanel className="overflow-hidden group h-full flex flex-col hover:border-primary/30 transition-colors">
        <div className="relative h-52 sm:h-56 overflow-hidden">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <h3 className="absolute bottom-4 left-4 right-4 text-xl font-bold text-white">
            {destination.name}
          </h3>
        </div>
        <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">
            {destination.description}
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {destination.distance}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-primary" />
              {destination.duration}
            </span>
          </div>
          <Button className="w-full bg-gradient-to-r from-primary to-secondary" asChild>
            <Link href={bookHref}>
              Book Trip <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </GlassPanel>
    </FadeIn>
  )
}
