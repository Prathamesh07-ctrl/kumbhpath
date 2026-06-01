'use client'

import { Phone, MapPin, AlertTriangle, Heart, Shield } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { FadeIn } from '@/components/site/fade-in'
import { GlassPanel } from '@/components/site/glass-panel'
import { Button } from '@/components/ui/button'

const EMERGENCY_NUMBERS = [
  { name: 'Police', number: '100', icon: Shield, color: 'bg-blue-500' },
  { name: 'Ambulance', number: '108', icon: Heart, color: 'bg-red-500' },
  { name: 'Fire', number: '101', icon: AlertTriangle, color: 'bg-orange-500' },
]

const NASHIK_CONTACTS = [
  {
    name: 'Nashik City Police',
    number: '0253-2575001',
    description: '24/7 Police Helpline',
  },
  {
    name: 'Civil Hospital Nashik',
    number: '0253-2457700',
    description: 'Emergency Medical Services',
  },
  {
    name: 'Kumbh Mela Help Desk',
    number: '1800-XXX-XXXX',
    description: 'Tourist Assistance (Coming Soon)',
  },
  {
    name: 'Lost & Found Center',
    number: '1800-XXX-XXXX',
    description: 'Report Lost Items/People (Coming Soon)',
  },
]

export default function EmergencyPage() {
  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`
  }

  const handleShareLocation = async () => {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        })
      })

      const { latitude, longitude } = position.coords
      const locationUrl = `https://maps.google.com/?q=${latitude},${longitude}`
      
      await navigator.clipboard.writeText(locationUrl)
      alert('Location copied to clipboard! You can now share it via WhatsApp or SMS.')
      
      // Optional: Open WhatsApp with pre-filled message
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`My current location: ${locationUrl}`)}`
      window.open(whatsappUrl, '_blank')
    } catch (error) {
      console.error('Error getting location:', error)
      alert('Unable to get your location. Please enable location services.')
    }
  }

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <FadeIn>
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Emergency Services</h1>
            <p className="text-muted-foreground text-lg">
              Quick access to emergency contacts and services in Nashik
            </p>
          </div>
        </FadeIn>

        {/* SOS Button */}
        <FadeIn delay={0.1}>
          <div className="flex justify-center mb-12">
            <button
              onClick={() => handleCall('100')}
              className="relative group"
            >
              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75" />
              <div className="relative bg-red-600 hover:bg-red-700 text-white rounded-full w-32 h-32 flex items-center justify-center transition-all group-hover:scale-110 shadow-2xl">
                <div className="text-center">
                  <Phone className="w-12 h-12 mx-auto mb-1" />
                  <span className="text-xl font-bold">SOS</span>
                </div>
              </div>
            </button>
          </div>
          <p className="text-center text-sm text-muted-foreground mb-8">
            Tap SOS to call Police (100) immediately
          </p>
        </FadeIn>

        {/* Emergency Numbers Grid */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {EMERGENCY_NUMBERS.map((item) => {
              const Icon = item.icon
              return (
                <GlassPanel key={item.name} className="p-6 text-center">
                  <div className={`${item.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                  <Button
                    onClick={() => handleCall(item.number)}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {item.number}
                  </Button>
                </GlassPanel>
              )
            })}
          </div>
        </FadeIn>

        {/* Nashik-Specific Contacts */}
        <FadeIn delay={0.3}>
          <GlassPanel className="p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Nashik Emergency Contacts</h2>
            <div className="space-y-4">
              {NASHIK_CONTACTS.map((contact) => (
                <div
                  key={contact.name}
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold">{contact.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {contact.description}
                    </p>
                  </div>
                  <Button
                    onClick={() => handleCall(contact.number)}
                    variant="outline"
                    size="sm"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {contact.number}
                  </Button>
                </div>
              ))}
            </div>
          </GlassPanel>
        </FadeIn>

        {/* Share Location */}
        <FadeIn delay={0.4}>
          <GlassPanel className="p-8 mb-8">
            <div className="flex items-start gap-4">
              <MapPin className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">Share Your Location</h3>
                <p className="text-muted-foreground mb-4">
                  In case of emergency, share your exact location with friends, family, or emergency services.
                </p>
                <Button
                  onClick={handleShareLocation}
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Get & Share My Location
                </Button>
              </div>
            </div>
          </GlassPanel>
        </FadeIn>

        {/* Google Maps Link */}
        <FadeIn delay={0.5}>
          <GlassPanel className="p-8">
            <h3 className="text-xl font-semibold mb-4">Nearby Hospitals</h3>
            <p className="text-muted-foreground mb-4">
              Find the nearest hospitals and medical facilities in Nashik.
            </p>
            <Button
              asChild
              variant="outline"
              className="w-full sm:w-auto"
            >
              <a
                href="https://maps.google.com/maps?q=hospitals+near+me+nashik"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Open in Google Maps
              </a>
            </Button>
          </GlassPanel>
        </FadeIn>
      </div>
    </PageShell>
  )
}
