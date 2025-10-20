import { getApiUrl } from '../config/env';

export class ApiService {
  constructor() {
    this.apiUrl = getApiUrl();
  }

  // Método genérico para hacer peticiones GET
  async get(endpoint, token = null) {
    try {
      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        method: 'GET',
        headers
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en GET:', error);
      throw error;
    }
  }

  // Método genérico para hacer peticiones POST
  async post(endpoint, data, token = null) {
    try {
      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error('Error en POST:', error);
      throw error;
    }
  }

  // Método genérico para hacer peticiones PUT
  async put(endpoint, data, token = null) {
    try {
      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error('Error en PUT:', error);
      throw error;
    }
  }

  // Método genérico para hacer peticiones DELETE
  async delete(endpoint, token = null) {
    try {
      const headers = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.apiUrl}${endpoint}`, {
        method: 'DELETE',
        headers
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en DELETE:', error);
      throw error;
    }
  }

  // Método específico para crear usuario
  async crearUsuario(usuario, token) {
    try {
      const response = await fetch(`${this.apiUrl}usuarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(usuario)
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al crear usuario:', error);
      throw error;
    }
  }

  // Método específico para recargar
  async recargar(recarga, token) {
    try {
      const response = await fetch(`${this.apiUrl}usuarios/recargar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(recarga)
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al recargar:', error);
      throw error;
    }
  }

  // Método específico para pagar
  async pagar(monto, token) {
    try {
      console.log('Token que se está enviando para pagar:', token);
      console.log('URL de la petición pagar:', `${this.apiUrl}usuarios/pagar`);
      console.log('Monto a pagar:', monto);

      const response = await fetch(`${this.apiUrl}usuarios/pagar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ monto })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response pagar:', errorText);
        throw new Error(`Error en la petición: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al pagar:', error);
      throw error;
    }
  }

  // Método específico para confirmar pago
  async confirmarPago(codigo, token) {
    try {
      const response = await fetch(`${this.apiUrl}usuarios/confirmar-pago`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ codigo })
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al confirmar pago:', error);
      throw error;
    }
  }

  // Método específico para obtener saldo
  async saldo(token) {
    try {
      console.log('Token que se está enviando:', token);
      console.log('URL de la petición:', `${this.apiUrl}usuarios/saldo`);

      const response = await fetch(`${this.apiUrl}usuarios/saldo`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Error en la petición: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al obtener saldo:', error);
      throw error;
    }
  }
}
