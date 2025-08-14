import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import LoginForm from './LoginForm'

describe('LoginForm', () => {
  it('should render all form fields and login button', () => {
    render(<LoginForm />)
    
    expect(screen.getByLabelText(/código de cliente/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/usuario/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /iniciar sesión/i })).toBeInTheDocument()
  })

  it('should have login button disabled when form loads', () => {
    render(<LoginForm />)
    
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    expect(loginButton).toBeDisabled()
  })

  it('should keep login button disabled when only one field is filled', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const clientCodeInput = screen.getByLabelText(/código de cliente/i)
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    
    await user.type(clientCodeInput, '12345')
    
    expect(loginButton).toBeDisabled()
  })

  it('should keep login button disabled when only two fields are filled', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const clientCodeInput = screen.getByLabelText(/código de cliente/i)
    const usernameInput = screen.getByLabelText(/usuario/i)
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    
    await user.type(clientCodeInput, '12345')
    await user.type(usernameInput, 'usuario_prueba')
    
    expect(loginButton).toBeDisabled()
  })

  it('should enable login button when all three fields are filled', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const clientCodeInput = screen.getByLabelText(/código de cliente/i)
    const usernameInput = screen.getByLabelText(/usuario/i)
    const passwordInput = screen.getByLabelText(/contraseña/i)
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    
    await user.type(clientCodeInput, '12345')
    await user.type(usernameInput, 'usuario_prueba')
    await user.type(passwordInput, 'contraseña123')
    
    expect(loginButton).toBeEnabled()
  })

  it('should call Login function with correct values when login button is clicked', async () => {
    const mockLogin = jest.fn()
    const user = userEvent.setup()
    
    render(<LoginForm onLogin={mockLogin} />)
    
    const clientCodeInput = screen.getByLabelText(/código de cliente/i)
    const usernameInput = screen.getByLabelText(/usuario/i)
    const passwordInput = screen.getByLabelText(/contraseña/i)
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    
    await user.type(clientCodeInput, '12345')
    await user.type(usernameInput, 'usuario_prueba')
    await user.type(passwordInput, 'contraseña123')
    
    await user.click(loginButton)
    
    expect(mockLogin).toHaveBeenCalledTimes(1)
    expect(mockLogin).toHaveBeenCalledWith({
      clientCode: '12345',
      username: 'usuario_prueba',
      password: 'contraseña123'
    })
  })

  it('should disable login button again when a field becomes empty', async () => {
    const user = userEvent.setup()
    render(<LoginForm />)
    
    const clientCodeInput = screen.getByLabelText(/código de cliente/i)
    const usernameInput = screen.getByLabelText(/usuario/i)
    const passwordInput = screen.getByLabelText(/contraseña/i)
    const loginButton = screen.getByRole('button', { name: /iniciar sesión/i })
    
    // Fill all fields
    await user.type(clientCodeInput, '12345')
    await user.type(usernameInput, 'usuario_prueba')
    await user.type(passwordInput, 'contraseña123')
    
    expect(loginButton).toBeEnabled()
    
    // Clear one field
    await user.clear(passwordInput)
    
    expect(loginButton).toBeDisabled()
  })
})
