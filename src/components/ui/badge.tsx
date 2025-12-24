import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-neutral-100 text-neutral-800',
        primary: 'bg-primary-100 text-primary-800',
        secondary: 'bg-navy-100 text-navy-800',
        success: 'bg-success-50 text-success-600',
        warning: 'bg-warning-50 text-warning-600',
        error: 'bg-error-50 text-error-600',
        outline: 'border border-neutral-200 text-neutral-700',
        // Guest tiers
        standard: 'bg-neutral-100 text-neutral-700',
        silver: 'bg-neutral-200 text-neutral-800',
        gold: 'bg-primary-100 text-primary-700 border border-primary-200',
        platinum: 'bg-navy-100 text-navy-700 border border-navy-200',
        diamond: 'bg-gradient-to-r from-primary-500 to-navy-500 text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
