import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = 'primary',
    size = 'md',
    loading,
    leftIcon,
    rightIcon,
    children,
    disabled,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50',
        {
          'bg-[var(--color-primary)] text-white hover:bg-[var(--navy-800)]': variant === 'primary',
          'bg-[var(--color-secondary)] text-white hover:brightness-95': variant === 'secondary',
          'border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white':
            variant === 'outline',
          'text-[var(--color-primary)] hover:bg-[var(--color-surface-muted)]': variant === 'ghost',
          'bg-white text-[var(--color-primary)] hover:bg-[var(--color-surface-muted)]':
            variant === 'inverse',
          'min-h-9 px-3 text-sm': size === 'sm',
          'min-h-11 px-5': size === 'md',
          'min-h-13 px-7 text-lg': size === 'lg',
        },
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <LoaderCircle className="animate-spin" size={18} aria-hidden="true" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
})
