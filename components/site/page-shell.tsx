import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { cn } from '@/lib/utils'

interface PageShellProps {
  children: React.ReactNode
  className?: string
  hero?: boolean
}

export function PageShell({ children, className, hero = false }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main
        className={cn(
          'flex-1',
          hero ? 'pt-16' : 'pt-24 pb-8',
          className
        )}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
