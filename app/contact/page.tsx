'use client'

import { useState } from 'react'
import { PageShell } from '@/components/site/page-shell'
import { GlassPanel } from '@/components/site/glass-panel'
import { FadeIn } from '@/components/site/fade-in'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const whatsappUrl =
    'https://wa.me/919876543210?text=' +
    encodeURIComponent('Hello KumbhPath, I need help planning my Nashik Kumbh trip.')

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
            We&apos;re here to help
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Questions about packages, group bookings, or Kumbh Mela 2027? Reach
            our pilgrim support team anytime.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <FadeIn className="lg:col-span-3">
            <GlassPanel variant="accent" className="p-6 sm:p-8">
              {sent ? (
                <div className="text-center py-8">
                  <p className="text-lg font-semibold text-primary mb-2">
                    Message received!
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Our team will respond within 24 hours during Mela season.
                  </p>
                  <Button className="mt-6" variant="outline" onClick={() => setSent(false)}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" required placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required placeholder="you@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="How can we help with your pilgrimage?"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary">
                    Send Message
                  </Button>
                </form>
              )}
            </GlassPanel>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-2 space-y-4">
            <GlassPanel className="p-6">
              <h2 className="font-semibold mb-4">Get in touch</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:hello@kumbhpath.com" className="text-muted-foreground hover:text-primary">
                      hello@kumbhpath.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href="tel:+919876543210" className="text-muted-foreground hover:text-primary">
                      +91 98765 43210
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Office</p>
                    <p className="text-muted-foreground">
                      Nashik, Maharashtra — Kumbh Mela 2027
                    </p>
                  </div>
                </li>
              </ul>
            </GlassPanel>

            <Button
              className="w-full h-12 bg-[#25D366] hover:bg-[#20bd5a] text-white"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5 mr-2" />
                Chat on WhatsApp
              </a>
            </Button>
          </FadeIn>
        </div>
      </div>
    </PageShell>
  )
}
