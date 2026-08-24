import type { HTMLAttributes } from 'react'
import { cn } from '../utils'
export const Badge = ({ className, children, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full bg-[var(--blue-100)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]',
      className,
    )}
    {...props}
  >
    {children}
  </span>
)
