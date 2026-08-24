import { Check, Menu, Plus } from 'lucide-react'
import { useState } from 'react'
import {
  Badge,
  Button,
  Checkbox,
  Container,
  Divider,
  IconButton,
  Input,
  Radio,
  SectionHeading,
  Select,
  Textarea,
} from '@/app/ui'

export function App() {
  const [activeTab, setActiveTab] = useState<'form' | 'actions'>('form')
  return (
    <main id="main" className="min-h-screen bg-[var(--color-background)]">
      <header className="border-b border-[var(--color-border)] bg-white">
        <Container className="flex h-[var(--header-height)] items-center justify-between">
          <div>
            <p className="type-label text-[var(--color-accent-strong)]">Template</p>
            <p className="font-display text-lg font-bold text-[var(--color-primary)]">
              static-page-starter
            </p>
          </div>
          <IconButton label="Open menu">
            <Menu aria-hidden="true" />
          </IconButton>
        </Container>
      </header>
      <Container className="py-16 lg:py-24">
        <SectionHeading
          eyebrow="Tailwind + shadcn"
          title="A focused foundation for your next static page."
          description="Reusable, accessible UI primitives with design tokens and sensible defaults. Copy the components you need and build your own page on top."
        />
        <Divider className="my-12" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <section>
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Base UI</Badge>
              <span className="type-caption text-[var(--color-text-muted)]">
                Ready to customise
              </span>
            </div>
            <h2 className="type-h3 mt-5">Small components, clear composition.</h2>
            <ul className="mt-6 grid gap-3 text-[var(--color-text-muted)]">
              {[
                'Accessible form fields',
                'Token-based visual language',
                'Responsive Tailwind layout',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check size={18} className="text-[var(--color-secondary)]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setActiveTab('form')}>Form controls</Button>
              <Button variant="outline" onClick={() => setActiveTab('actions')}>
                Actions
              </Button>
            </div>
          </section>
          <section className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:p-8">
            {activeTab === 'form' ? (
              <div className="grid gap-5">
                <Input label="Name" placeholder="Alex Morgan" />
                <Select
                  label="Component type"
                  options={[
                    { label: 'Choose a component', value: '' },
                    { label: 'Button', value: 'button' },
                    { label: 'Form field', value: 'field' },
                  ]}
                />
                <Textarea label="Notes" placeholder="Describe your page idea…" />
                <div className="grid gap-2 sm:grid-cols-2">
                  <Checkbox id="ready" label="Ready to use" defaultChecked />
                  <Radio id="primary" name="variant" label="Primary variant" defaultChecked />
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="inverse" className="bg-[var(--color-primary)]">
                  Inverse
                </Button>
                <button className="flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 font-semibold">
                  <Plus size={17} />
                  Custom action
                </button>
              </div>
            )}
          </section>
        </div>
      </Container>
    </main>
  )
}
