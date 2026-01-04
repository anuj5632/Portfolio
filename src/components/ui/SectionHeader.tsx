'use client'

import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  badge?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  badge,
  title,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'space-y-4 mb-12 md:mb-16',
        align === 'center' && 'text-center',
        className
      )}
    >
      {badge && (
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
          {badge}
        </span>
      )}
      <h2 className="section-heading">
        <span className="gradient-text">{title}</span>
      </h2>
      {description && (
        <p className={cn(
          'section-subheading text-muted-foreground',
          align === 'center' && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </div>
  )
}
