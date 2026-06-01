/**
 * Button Component
 * 
 * Versatile button with multiple variants and states.
 * Supports primary (saffron), secondary, Google sign-in, and loading states.
 */

import React, { ButtonHTMLAttributes } from 'react'
import { Spinner } from './Spinner'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'google' | 'ghost'
  loading?: boolean
  icon?: React.ReactNode
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  loading = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = `
    relative
    px-6 py-3
    rounded-xl
    font-semibold
    text-base
    transition-all
    duration-200
    flex
    items-center
    justify-center
    gap-2
    focus:outline-none
    focus:ring-2
    focus:ring-offset-2
    disabled:opacity-50
    disabled:cursor-not-allowed
  `

  const variantStyles = {
    primary: `
      bg-gradient-to-r from-saffron-600 to-saffron-500
      text-white
      hover:from-saffron-700
      hover:to-saffron-600
      focus:ring-saffron-500
      shadow-lg
      hover:shadow-xl
      active:scale-95
    `,
    secondary: `
      bg-white/10
      text-white
      border-2 border-white/30
      hover:bg-white/20
      hover:border-white/50
      focus:ring-white/50
      backdrop-blur-sm
      active:scale-95
    `,
    google: `
      bg-white
      text-gray-700
      hover:bg-gray-50
      focus:ring-gray-300
      shadow-md
      hover:shadow-lg
      active:scale-95
    `,
    ghost: `
      bg-transparent
      text-saffron-300
      hover:text-saffron-200
      hover:bg-white/5
      focus:ring-saffron-500/50
      active:scale-95
    `,
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Spinner size="sm" color={variant === 'google' ? 'gray' : 'white'} />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {icon && <span className="flex-shrink-0">{icon}</span>}
          <span>{children}</span>
        </>
      )}
    </button>
  )
}

export default Button
