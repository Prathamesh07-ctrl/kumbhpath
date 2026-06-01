/**
 * Spinner Component
 * 
 * Saffron-themed animated loading spinner with size variants.
 */

import React from 'react'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: 'white' | 'saffron' | 'gray'
  className?: string
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'saffron',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  const colorStyles = {
    white: 'border-white',
    saffron: 'border-saffron-500',
    gray: 'border-gray-400',
  }

  return (
    <div
      className={`
        ${sizeStyles[size]}
        ${colorStyles[color]}
        border-2
        border-t-transparent
        rounded-full
        animate-spin
        ${className}
      `}
    />
  )
}

export default Spinner
