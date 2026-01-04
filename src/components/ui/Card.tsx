'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function Card({ children, className, hover = true, glow = false }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        'relative rounded-2xl bg-gradient-to-br from-white/[0.05] to-transparent',
        'border border-white/10 backdrop-blur-sm',
        'overflow-hidden',
        hover && 'cursor-pointer',
        glow && 'shadow-lg shadow-primary/10',
        className
      )}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl',
        'bg-white/[0.03] backdrop-blur-xl',
        'border border-white/10',
        'shadow-xl shadow-black/10',
        className
      )}
    >
      {children}
    </div>
  )
}

interface GradientCardProps {
  children: React.ReactNode
  className?: string
  gradientFrom?: string
  gradientTo?: string
}

export function GradientCard({
  children,
  className,
  gradientFrom = 'from-violet-500/20',
  gradientTo = 'to-cyan-500/20',
}: GradientCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'group relative rounded-2xl p-[1px]',
        'bg-gradient-to-br',
        gradientFrom,
        gradientTo,
        className
      )}
    >
      <div className="relative rounded-2xl bg-background/95 backdrop-blur-xl h-full">
        {children}
      </div>
    </motion.div>
  )
}
