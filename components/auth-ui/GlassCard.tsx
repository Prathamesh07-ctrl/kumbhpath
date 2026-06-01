/**
 * GlassCard Component
 * 
 * A premium glassmorphism card with backdrop blur and gradient borders.
 * Matches KumbhPath's spiritual, modern aesthetic with saffron-gold theme.
 */

import React, { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent'
  onClick?: () => void
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  variant = 'default',
  onClick,
}) => {
  const baseStyles = `
    relative
    backdrop-blur-xl
    rounded-2xl
    border
    shadow-2xl
    transition-all
    duration-300
  `

  const variantStyles = {
    default: `
      bg-white/10
      border-white/20
      hover:bg-white/15
      hover:border-white/30
    `,
    accent: `
      bg-gradient-to-br from-saffron-500/10 to-gold-500/10
      border-saffron-400/30
      hover:from-saffron-500/15
      hover:to-gold-500/15
      hover:border-saffron-400/50
    `,
  }

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-saffron-500/20 via-gold-500/20 to-saffron-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      {/* Card content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default GlassCard
