import { getApiUrl } from '../config/env';

export class AuthService {
  constructor() {
    this.apiUrl = getApiUrl();
  }

  // Método para realizar login
  async login(loginData) {
    try {
      const response = await fetch(`${this.apiUrl}auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData)
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en el login:', error);
      throw error;
    }
  }

  // Método para realizar logout
  async logout(token) {
    try {
      const response = await fetch(`${this.apiUrl}auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en el logout:', error);
      throw error;
    }
  }
}
