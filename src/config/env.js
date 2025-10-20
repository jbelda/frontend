// Configuración de variables de entorno
export const config = {
  API_URL: 'http://localhost:3000/'
};

// Función para obtener la URL de la API
export const getApiUrl = () => {
  return config.API_URL;
};

// Función para obtener configuración completa
export const getConfig = () => {
  return config;
};


