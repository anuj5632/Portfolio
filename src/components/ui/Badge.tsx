'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'outline'
  className?: string
  animated?: boolean
}

export function Badge({
  children,
  variant = 'default',
  className,
  animated = false,
}: BadgeProps) {
  const variants = {
    default: 'bg-white/10 text-foreground/80',
    primary: 'bg-primary/20 text-primary',
    secondary: 'bg-secondary/20 text-secondary',
    outline: 'border border-white/20 text-foreground/80',
  }

  const Wrapper = animated ? motion.span : 'span'
  const animationProps = animated
    ? {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.95 },
      }
    : {}

  return (
    <Wrapper
      {...animationProps}
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </Wrapper>
  )
}
