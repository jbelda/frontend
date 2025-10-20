export class Usuario {
  constructor(data = {}) {
    this.primer_nombre = data.primer_nombre || '';
    this.apellido = data.apellido || '';
    this.documento_identificacion = data.documento_identificacion || '';
    this.email = data.email || '';
    this.telefono = data.telefono || '';
    this.password = data.password || '';
    this.remember_token = data.remember_token || null;
  }

  // Método para obtener el nombre completo
  getNombreCompleto() {
    return `${this.primer_nombre} ${this.apellido}`.trim();
  }

  // Método para validar email
  isValidEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  // Método para validar datos requeridos
  isValid() {
    return this.primer_nombre && 
           this.apellido && 
           this.documento_identificacion && 
           this.email && 
           this.telefono && 
           this.password;
  }

  // Método para convertir a objeto plano
  toObject() {
    return {
      primer_nombre: this.primer_nombre,
      apellido: this.apellido,
      documento_identificacion: this.documento_identificacion,
      email: this.email,
      telefono: this.telefono,
      password: this.password,
      remember_token: this.remember_token
    };
  }
}


