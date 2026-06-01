/**
 * Input Component
 * 
 * Styled input field with support for icons, error states, and labels.
 * Matches KumbhPath's saffron-gold theme with glassmorphism design.
 */

import React, { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
  className?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-white/90 mb-2">
            {label}
          </label>
        )}
        
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            className={`
              w-full
              px-4 py-3
              bg-white/10
              backdrop-blur-sm
              border-2
              rounded-xl
              text-white
              placeholder-white/40
              transition-all
              duration-200
              focus:outline-none
              focus:ring-2
              focus:ring-offset-0
              ${icon ? 'pl-10' : ''}
              ${
                error
                  ? 'border-red-400/50 focus:border-red-400 focus:ring-red-400/50'
                  : 'border-white/20 focus:border-saffron-400 focus:ring-saffron-400/50'
              }
              ${className}
            `}
            {...props}
          />
        </div>
        
        {error && (
          <p className="mt-2 text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
