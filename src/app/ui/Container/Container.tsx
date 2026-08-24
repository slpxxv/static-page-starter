import type { HTMLAttributes } from 'react'
import { cn } from '../utils'
export const Container = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn('mx-auto w-full max-w-[var(--container-width)] px-4 sm:px-6 lg:px-8', className)}
    {...props}
  />
)
