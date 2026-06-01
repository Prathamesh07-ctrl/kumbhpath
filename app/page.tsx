'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Star,
  Compass,
  Package,
  Sparkles,
} from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { FadeIn } from '@/components/site/fade-in'
import { GlassPanel } from '@/components/site/glass-panel'
import { DestinationCard } from '@/components/site/destination-card'
import { PackageCard } from '@/components/site/package-card'
import { Button } from '@/components/ui/button'
import {
  DESTINATIONS,
  PACKAGES,
  TESTIMONIALS,
  HERO_STATS,
} from '@/lib/site-content'

const HERO_IMAGE = '/hero-nashik.png'

export default function HomePage() {
  const featuredDestinations = DESTINATIONS.slice(0, 3)
  const popularPackages = PACKAGES.slice(0, 3)

  return (
    <PageShell hero>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Ram Kund and Nashik ghats at night"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 dark:from-background/98 dark:via-background/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
            >
              Nashik Kumbh Mela 2027
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Your sacred path through{' '}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Nashik
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-lg text-muted-foreground mb-8 max-w-xl"
            >
              Book rides to Trimbakeshwar, Panchvati, Ram Kund, and every holy
              destination — premium packages, transparent fares, pilgrim-first care.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary text-base"
                asChild
              >
                <Link href="/booking">
                  Book Ride <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base" asChild>
                <Link href="/destinations">
                  <Compass className="mr-2 h-4 w-4" />
                  Explore Places
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-4 max-w-md"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 sm:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                Sacred sites
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold">Featured Destinations</h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/destinations">
                View all <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDestinations.map((d, i) => (
              <DestinationCard key={d.slug} destination={d} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                Curated journeys
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold">Popular Packages</h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/packages">
                <Package className="mr-2 h-4 w-4" />
                All packages
              </Link>
            </Button>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularPackages.map((p, i) => (
              <PackageCard key={p.slug} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <GlassPanel
              variant="accent"
              className="p-8 sm:p-12 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <Sparkles className="h-10 w-10 text-accent mx-auto mb-4 relative" />
              <h2 className="text-2xl sm:text-3xl font-bold mb-3 relative">
                Ready for your Kumbh yatra?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-6 relative">
                Book a ride in minutes or explore our spiritual packages for
                solo pilgrims, families, and VIP darshan.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center relative">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary" asChild>
                  <Link href="/booking">Book Ride Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/destinations">Explore Places</Link>
                </Button>
              </div>
            </GlassPanel>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
              Pilgrim stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Testimonials</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.08}>
                <GlassPanel className="p-6 h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                </GlassPanel>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
