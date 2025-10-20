export class LoginModel {
  constructor(data = {}) {
    this.email = data.email || '';
    this.password = data.password || '';
  }

  // Método para validar email
  isValidEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  // Método para validar contraseña
  isValidPassword() {
    return this.password.length >= 6;
  }

  // Método para validar todos los datos
  isValid() {
    return this.isValidEmail() && this.isValidPassword();
  }

  // Método para obtener mensajes de error
  getErrores() {
    const errores = [];
    
    if (!this.email) {
      errores.push('El email es requerido');
    } else if (!this.isValidEmail()) {
      errores.push('El email debe tener un formato válido');
    }
    
    if (!this.password) {
      errores.push('La contraseña es requerida');
    } else if (!this.isValidPassword()) {
      errores.push('La contraseña debe tener al menos 6 caracteres');
    }
    
    return errores;
  }

  // Método para limpiar datos sensibles
  sanitize() {
    return {
      email: this.email,
      // No incluir la contraseña en el objeto sanitizado
    };
  }

  // Método para convertir a objeto plano
  toObject() {
    return {
      email: this.email,
      password: this.password
    };
  }

  // Método para crear desde formulario
  static fromForm(formData) {
    return new LoginModel({
      email: formData.email?.trim() || '',
      password: formData.password || ''
    });
  }
}


