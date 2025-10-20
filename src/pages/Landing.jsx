import { Link } from 'react-router-dom'

const Landing = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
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
              <Link 
                to="/login"
                className="text-gray-300 hover:text-white px-4 py-2 text-sm font-medium"
              >
                Iniciar sesión
              </Link>
              <Link 
                to="/register"
                className="bg-white text-gray-900 hover:bg-gray-100 px-4 py-2 text-sm font-medium rounded"
              >
                Registrarme
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Bienvenido a ePayco
            </h1>
            <p className="text-lg text-gray-600">
              Tu plataforma de pagos digitales
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-gray-400">
              &copy; 2024 ePayco. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing