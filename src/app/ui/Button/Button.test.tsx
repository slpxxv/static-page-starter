import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'
describe('Button', () => {
  it('renders a label and handles interaction', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Wyślij</Button>)
    await user.click(screen.getByRole('button', { name: 'Wyślij' }))
    expect(onClick).toHaveBeenCalledOnce()
  })
  it('disables while loading', () => {
    render(<Button loading>Wyślij</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })
})
