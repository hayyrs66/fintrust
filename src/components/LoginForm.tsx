'use client'

import { useState } from 'react'

interface LoginFormProps {
  onLogin?: (data: { clientCode: string; username: string; password: string }) => void
}

interface FormData {
  clientCode: string
  username: string
  password: string
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [formData, setFormData] = useState<FormData>({
    clientCode: '',
    username: '',
    password: ''
  })

  const handleInputChange = (field: keyof FormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }))
  }

  const isFormValid = () => {
    return formData.clientCode.trim() !== '' && 
           formData.username.trim() !== '' && 
           formData.password.trim() !== ''
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (isFormValid()) {
      const loginData = {
        clientCode: formData.clientCode,
        username: formData.username,
        password: formData.password
      }
      
      if (onLogin) {
        onLogin(loginData)
      } else {
        // Solo mostrar alert si no hay función onLogin externa
        console.log('Login attempt with:', loginData);
        alert(`Bienvenido! Cliente: ${loginData.clientCode}, Usuario: ${loginData.username}`);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            FinTrust
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ingresa a tu cuenta bancaria digital
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="clientCode" className="block text-sm font-medium text-gray-700">
                Código de Cliente
              </label>
              <input
                id="clientCode"
                name="clientCode"
                type="text"
                required
                value={formData.clientCode}
                onChange={handleInputChange('clientCode')}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                placeholder="Ej: 123456789"
              />
            </div>
            
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                Usuario
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={formData.username}
                onChange={handleInputChange('username')}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                placeholder="Tu nombre de usuario"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleInputChange('password')}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-gray-900"
                placeholder="Tu contraseña segura"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={!isFormValid()}
              className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                isFormValid()
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              Iniciar sesión
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
