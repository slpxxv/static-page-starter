import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '../utils'
type FieldProps = { label: string; helper?: string; error?: string; required?: boolean }
export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & FieldProps
>(function Input({ id, label, helper, error, required, className, ...props }, ref) {
  const fieldId = id ?? label.toLowerCase().replaceAll(' ', '-')
  const descriptionId = `${fieldId}-description`
  return (
    <div className="space-y-2">
      <label htmlFor={fieldId} className="type-body-sm font-semibold text-[var(--color-text)]">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--color-error)]">
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={fieldId}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={helper || error ? descriptionId : undefined}
        className={cn(
          'min-h-12 w-full rounded-[var(--radius-md)] border bg-white px-4 text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] transition-shadow hover:border-[var(--color-secondary)] focus:border-[var(--color-secondary)] focus:outline-none focus:ring-4 focus:ring-[var(--blue-100)] disabled:cursor-not-allowed disabled:bg-[var(--color-surface-muted)]',
          error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]',
          className,
        )}
        {...props}
      />
      {(helper || error) && (
        <p
          id={descriptionId}
          className={cn(
            'type-caption',
            error ? 'text-[var(--color-error)]' : 'text-[var(--color-text-subtle)]',
          )}
        >
          {error || helper}
        </p>
      )}
    </div>
  )
})
