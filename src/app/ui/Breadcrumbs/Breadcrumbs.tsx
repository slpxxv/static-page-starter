import { ChevronRight } from 'lucide-react'
export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav
      aria-label="Okruszki"
      className="type-body-sm flex flex-wrap items-center gap-2 text-[var(--color-text-subtle)]"
    >
      {items.map((item, index) => (
        <span className="inline-flex items-center gap-2" key={item.label}>
          {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
          {item.href ? (
            <a className="hover:text-[var(--color-primary)]" href={item.href}>
              {item.label}
            </a>
          ) : (
            <span aria-current="page" className="text-[var(--color-text)]">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
