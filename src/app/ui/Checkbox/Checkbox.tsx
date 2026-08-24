import type { InputHTMLAttributes } from 'react'
export const Checkbox = ({
  label,
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
    <input id={id} type="checkbox" className="h-5 w-5 accent-[var(--color-secondary)]" {...props} />
    {label}
  </label>
)
