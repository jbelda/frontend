# Frontend ePayco - Prueba Técnica

Este es un proyecto de React configurado con Vite y Tailwind CSS para la prueba técnica de ePayco.

## Características

- ⚛️ React 18
- 🚀 Vite como herramienta de construcción
- 🎨 Tailwind CSS para estilos
- 📦 Configuración moderna de desarrollo
- 🔐 Autenticación con JWT
- 💰 Gestión de saldo y pagos
- 📱 Diseño responsive

## Instalación

```bash
npm install
```

## Configuración de Entorno

### 1. Archivo de Configuración

El proyecto utiliza un archivo de configuración en `src/config/env.js` para manejar las variables de entorno:

```javascript
// src/config/env.js
export const config = {
  API_URL: 'http://localhost:3000/'  // URL de tu API backend
};

export const getApiUrl = () => {
  return config.API_URL;
};
```

### 2. Cambiar URL de la API

Para cambiar la URL de la API, edita el archivo `src/config/env.js`:

```javascript
export const config = {
  API_URL: 'https://tu-api.com/'  // Cambia esta URL por la de tu API
};
```

### 3. Variables de Entorno (Opcional)

Si prefieres usar variables de entorno, puedes crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000/
```

Y luego actualizar `src/config/env.js`:

```javascript
export const config = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/'
};
```

## Desarrollo

```bash
npm run dev
```

## Construcción

```bash
npm run build
```

## Vista previa

```bash
npm run preview
```

## Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
├── config/
│   └── env.js          # Configuración de variables de entorno
├── models/             # Modelos de datos
│   ├── usuario.model.js
│   ├── wallet.model.js
│   ├── recarga.model.js
│   └── login.model.js
├── pages/              # Páginas de la aplicación
│   ├── Landing.jsx
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   └── dashboard/
│       ├── Dashboard.jsx
│       └── Recargar.jsx
├── services/           # Servicios de API
│   ├── auth.service.js
│   └── api.service.js
├── App.jsx            # Componente principal
├── main.jsx           # Punto de entrada
└── index.css          # Estilos globales con Tailwind
```

## Funcionalidades

### Autenticación
- Login con email y contraseña
- Registro de nuevos usuarios
- Logout con limpieza de token

### Dashboard
- Visualización de saldo en tiempo real
- Recarga de saldo
- Procesamiento de pagos
- Confirmación de pagos con token

### API Endpoints
- `POST /auth/login` - Iniciar sesión
- `POST /auth/logout` - Cerrar sesión
- `POST /usuarios` - Crear usuario
- `GET /usuarios/saldo` - Obtener saldo
- `POST /usuarios/recargar` - Recargar saldo
- `POST /usuarios/pagar` - Procesar pago
- `POST /usuarios/confirmar-pago` - Confirmar pago

## Tecnologías utilizadas

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- ESLint
- PostCSS
- Autoprefixer

## Notas de Desarrollo

- El proyecto está configurado para trabajar con un backend en `http://localhost:3000/`
- Los tokens JWT se almacenan en `localStorage`
- El diseño es completamente responsive
- Se incluye manejo de errores y estados de carga


