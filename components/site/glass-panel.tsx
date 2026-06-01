import { cn } from '@/lib/utils'

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'accent'
}

export function GlassPanel({
  children,
  className,
  variant = 'default',
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border backdrop-blur-xl shadow-xl',
        variant === 'default' &&
          'bg-card/70 border-border/60 dark:bg-card/40 dark:border-white/10',
        variant === 'accent' &&
          'bg-gradient-to-br from-saffron-500/10 via-orange-500/5 to-gold-500/10 border-saffron-400/20 dark:from-saffron-500/15 dark:to-gold-500/10',
        className
      )}
    >
      {children}
    </div>
  )
}
