import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ApiService, AuthService } from '../../services'

const Dashboard = () => {
  const navigate = useNavigate()
  const [saldo, setSaldo] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loadingSaldo, setLoadingSaldo] = useState(true)
  const saldoCargadoRef = useRef(false)
  const [showTokenModal, setShowTokenModal] = useState(false)
  const [paymentToken, setPaymentToken] = useState('')

  // Datos de ejemplo para el dashboard
  const [recargaData, setRecargaData] = useState({
    documento: '',
    telefono: '',
    monto: ''
  })

  // Cargar saldo al montar el componente (solo una vez)
  useEffect(() => {
    // Evitar múltiples llamadas si ya se cargó el saldo
    if (saldoCargadoRef.current) return

    const cargarSaldo = async () => {
      try {
        setLoadingSaldo(true)
        saldoCargadoRef.current = true // Marcar como cargado inmediatamente
        
        const apiService = new ApiService()
        
        // Obtener token del localStorage o estado de autenticación
        const token = localStorage.getItem('authToken') || 'dummy-token'
        
        console.log('Cargando saldo...') // Debug log
        console.log('Token obtenido:', token)
        console.log('Token válido:', token && token !== 'dummy-token' && token.length > 10)
        
        const saldoData = await apiService.saldo(token)
        
        // Manejar la estructura de respuesta de la API
        if (saldoData.data && saldoData.data.wallet && saldoData.data.wallet.saldo) {
          const saldo = parseFloat(saldoData.data.wallet.saldo)
          setSaldo(saldo)
          console.log('Saldo obtenido:', saldo)
        } else {
          console.warn('Estructura de respuesta inesperada:', saldoData)
          setSaldo(0)
        }
        
      } catch (error) {
        console.error('Error al cargar saldo:', error)
        // En caso de error, mantener el saldo en 0
        setSaldo(0)
      } finally {
        setLoadingSaldo(false)
      }
    }

    cargarSaldo()
  }, []) // Sin dependencias para ejecutar solo una vez

  const [pagoData, setPagoData] = useState({
    monto: ''
  })

  const [confirmarPagoData, setConfirmarPagoData] = useState({
    codigo: ''
  })

  const handleRecarga = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const apiService = new ApiService()
      // Obtener token del localStorage
      const token = localStorage.getItem('authToken') || 'dummy-token'
      
      const response = await apiService.recargar(recargaData, token)
      
      console.log('Recarga exitosa:', response)
      setSuccess('Recarga realizada exitosamente')
      setRecargaData({ documento: '', telefono: '', monto: '' })
      
      // Actualizar saldo después de recargar
      try {
        const saldoData = await apiService.saldo(token)
        if (saldoData.data && saldoData.data.wallet && saldoData.data.wallet.saldo) {
          const nuevoSaldo = parseFloat(saldoData.data.wallet.saldo)
          setSaldo(nuevoSaldo)
          console.log('Saldo actualizado después de recarga:', nuevoSaldo)
        }
      } catch (saldoError) {
        console.error('Error al actualizar saldo:', saldoError)
        // No mostrar error al usuario, solo log
      }
      
    } catch (error) {
      console.error('Error en recarga:', error)
      setError('Error al realizar la recarga')
    } finally {
      setLoading(false)
    }
  }

  const handlePago = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const apiService = new ApiService()
      // Obtener token del localStorage
      const token = localStorage.getItem('authToken') || 'dummy-token'
      
      const response = await apiService.pagar(pagoData.monto, token)
      
      console.log('Pago exitoso:', response)
      
      // Si la respuesta contiene un token, mostrarlo en modal
      if (response.data && response.data.token) {
        setPaymentToken(response.data.token)
        setShowTokenModal(true)
        setSuccess('Token generado. Valida el código para procesar el pago.')
      } else {
        setSuccess('Pago realizado exitosamente')
      }
      
      setPagoData({ monto: '' })
      
    } catch (error) {
      console.error('Error en pago:', error)
      setError('Error al realizar el pago')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmarPago = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const apiService = new ApiService()
      // Obtener token del localStorage
      const token = localStorage.getItem('authToken') || 'dummy-token'
      
      const response = await apiService.confirmarPago(confirmarPagoData.codigo, token)
      
      console.log('Pago confirmado:', response)
      setSuccess('Pago confirmado exitosamente')
      setConfirmarPagoData({ codigo: '' })
      
      // Actualizar saldo después de confirmar pago
      try {
        const saldoData = await apiService.saldo(token)
        if (saldoData.data && saldoData.data.wallet && saldoData.data.wallet.saldo) {
          const nuevoSaldo = parseFloat(saldoData.data.wallet.saldo)
          setSaldo(nuevoSaldo)
          console.log('Saldo actualizado:', nuevoSaldo)
        }
      } catch (saldoError) {
        console.error('Error al actualizar saldo:', saldoError)
        // No mostrar error al usuario, solo log
      }
      
    } catch (error) {
      console.error('Error al confirmar pago:', error)
      setError('Error al confirmar el pago')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      // Obtener token del localStorage
      const token = localStorage.getItem('authToken') || 'dummy-token'
      
      // Llamar al servicio de logout
      const authService = new AuthService()
      await authService.logout(token)
      
      // Limpiar el token del localStorage
      localStorage.removeItem('authToken')
      
      console.log('Logout exitoso')
      
      // Redirigir al landing page
      navigate('/')
      
    } catch (error) {
      console.error('Error en logout:', error)
      // Limpiar el token del localStorage incluso si hay error
      localStorage.removeItem('authToken')
      // Aún así redirigir al landing en caso de error
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link to="/">
                <img 
                  src="https://epayco.com/wp-content/uploads/2023/04/logo-blanco.svg" 
                  alt="ePayco" 
                  className="h-8 w-auto"
                />
              </Link>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleLogout}
                className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-2 text-gray-600">Gestiona tus pagos y recargas</p>
          </div>

          {/* Balance Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg mb-8">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 bg-gray-900 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Saldo Actual</dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {loadingSaldo ? (
                        <div className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Cargando...
                        </div>
                      ) : (
                        `$${saldo.toLocaleString()}`
                      )}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {success && (
            <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">{success}</p>
                </div>
              </div>
            </div>
          )}

          {/* Actions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recargar */}
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Recargar</h3>
              </div>
              
              <p className="text-gray-600 mb-4">
                Recarga el saldo de tu cuenta o la de otro usuario
              </p>
              
              <Link
                to="/recargar"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-center block"
              >
                Ir a Recargar
              </Link>
            </div>

            {/* Pagar */}
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Pagar</h3>
              </div>
              
              <form onSubmit={handlePago} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monto
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                    placeholder="Monto a pagar"
                    value={pagoData.monto}
                    onChange={(e) => setPagoData({...pagoData, monto: e.target.value})}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? 'Procesando...' : 'Pagar'}
                </button>
              </form>
            </div>

            {/* Confirmar Pago */}
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900">Confirmar Pago</h3>
              </div>
              
              <form onSubmit={handleConfirmarPago} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Código de Confirmación
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                    placeholder="Código de confirmación"
                    value={confirmarPagoData.codigo}
                    onChange={(e) => setConfirmarPagoData({...confirmarPagoData, codigo: e.target.value})}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                >
                  {loading ? 'Procesando...' : 'Confirmar'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de Token de Pago */}
      {showTokenModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v3h8z" />
                </svg>
              </div>
              <div className="mt-2 text-center">
                <h3 className="text-lg font-medium text-gray-900">
                  Token de Pago Generado
                </h3>
                <div className="mt-2 px-7 py-3">
                  <p className="text-sm text-gray-500 mb-4">
                    Se ha generado un token para validar tu pago. Copia el código y úsalo para confirmar la transacción.
                  </p>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900 tracking-wider">
                      {paymentToken}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Nota: El correo no se pudo enviar, pero el token es válido.
                  </p>
                </div>
                <div className="flex justify-center space-x-4 mt-4">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paymentToken);
                      setSuccess('Token copiado al portapapeles');
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Copiar Token
                  </button>
                  <button
                    onClick={() => setShowTokenModal(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard