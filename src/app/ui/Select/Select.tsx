import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cn } from '../utils'
export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & {
    label: string
    options: { label: string; value: string }[]
    error?: string
    required?: boolean
  }
>(function Select({ id, label, options, error, required, className, ...props }, ref) {
  const fieldId = id ?? label.toLowerCase().replaceAll(' ', '-')
  return (
    <div className="space-y-2">
      <label htmlFor={fieldId} className="type-body-sm font-semibold">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--color-error)]">
            *
          </span>
        )}
      </label>
      <select
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(
          'min-h-12 w-full rounded-[var(--radius-md)] border bg-white px-4 text-[var(--color-text)] focus:border-[var(--color-secondary)] focus:outline-none focus:ring-4 focus:ring-[var(--blue-100)] disabled:bg-[var(--color-surface-muted)]',
          error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option value={option.value} key={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="type-caption text-[var(--color-error)]">{error}</p>}
    </div>
  )
})
