import type { ReactNode } from 'react'
import { cn } from '../utils'
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  children?: ReactNode
}) {
  return (
    <div
      className={cn('max-w-3xl', {
        'text-center mx-auto': align === 'center',
        'text-white': theme === 'dark',
      })}
    >
      {eyebrow && (
        <p
          className={cn(
            'type-label mb-4',
            theme === 'dark' ? 'text-[var(--color-accent)]' : 'text-[var(--color-accent-strong)]',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="type-h2">{title}</h2>
      {description && (
        <p
          className={cn('type-body-lg mt-5 max-w-2xl', {
            'mx-auto': align === 'center',
            'text-white/70': theme === 'dark',
            'text-[var(--color-text-muted)]': theme === 'light',
          })}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
