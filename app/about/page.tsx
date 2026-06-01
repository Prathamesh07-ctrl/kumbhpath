'use client'

import { PageShell } from '@/components/site/page-shell'
import { GlassPanel } from '@/components/site/glass-panel'
import { FadeIn } from '@/components/site/fade-in'
import { Heart, Eye, Sparkles, Shield, MapPin, Users } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const WHY_ITEMS = [
  {
    icon: MapPin,
    title: 'Local expertise',
    description: 'Drivers and guides who know Nashik ghats, temple timings, and Kumbh crowd patterns.',
  },
  {
    icon: Shield,
    title: 'Safe & reliable',
    description: 'Verified vehicles, transparent fares, and 24/7 support during Mela season.',
  },
  {
    icon: Users,
    title: 'For every pilgrim',
    description: 'Solo travelers, families, seniors, and VIP groups — packages tailored to you.',
  },
  {
    icon: Sparkles,
    title: 'Premium experience',
    description: 'Glass-smooth booking, real-time updates, and saffron-gold hospitality.',
  },
]

export default function AboutPage() {
  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            Our story
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">About KumbhPath</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We are building the smartest spiritual tourism platform for Nashik
            Kumbh Mela 2027 — connecting pilgrims to sacred places with dignity
            and ease.
          </p>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn delay={0.05}>
            <GlassPanel variant="accent" className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Heart className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-xl font-bold mb-2">Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To make every pilgrim&apos;s journey to Nashik effortless —
                    from Trimbakeshwar darshan to Panchvati ghats — with safe
                    rides, honest pricing, and technology that respects devotion.
                  </p>
                </div>
              </div>
            </GlassPanel>
          </FadeIn>

          <FadeIn delay={0.1}>
            <GlassPanel variant="accent" className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Eye className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-xl font-bold mb-2">Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    A India-wide spiritual mobility network where millions can
                    book temple circuits, Kumbh snan routes, and heritage trails
                    in one trusted platform — starting with Nashik 2027.
                  </p>
                </div>
              </div>
            </GlassPanel>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h2 className="text-2xl font-bold text-center mb-6">Why KumbhPath?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_ITEMS.map((item) => (
                <GlassPanel key={item.title} className="p-5">
                  <item.icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </GlassPanel>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="text-center pt-6">
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary" asChild>
              <Link href="/booking">Start your journey</Link>
            </Button>
          </FadeIn>
        </div>
      </div>
    </PageShell>
  )
}
