import { render, screen } from '@testing-library/react'
import { Input } from './Input'
describe('Input', () => {
  it('connects label and helper text accessibly', () => {
    render(<Input label="E-mail" helper="Użyj służbowego adresu" />)
    const input = screen.getByRole('textbox', { name: 'E-mail' })
    expect(input).toHaveAccessibleDescription('Użyj służbowego adresu')
  })
  it('exposes invalid state', () => {
    render(<Input label="Nazwa" error="Pole jest wymagane" />)
    expect(screen.getByRole('textbox', { name: 'Nazwa' })).toHaveAttribute('aria-invalid', 'true')
  })
})
