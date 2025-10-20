export class Recarga {
  constructor(data = {}) {
    this.documento = data.documento || '';
    this.telefono = data.telefono || '';
    this.monto = data.monto || 0;
  }

  // Método para validar documento
  isValidDocumento() {
    return this.documento && this.documento.trim() !== '';
  }

  // Método para validar teléfono
  isValidTelefono() {
    return this.telefono && this.telefono.trim() !== '';
  }

  // Método para validar monto
  isValidMonto() {
    return this.monto && !isNaN(this.monto) && this.monto > 0;
  }

  // Método para validar todos los datos
  isValid() {
    return this.isValidDocumento() && 
           this.isValidTelefono() && 
           this.isValidMonto();
  }

  // Método para formatear monto
  getMontoFormateado() {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(this.monto);
  }

  // Método para obtener mensajes de error
  getErrores() {
    const errores = [];
    
    if (!this.isValidDocumento()) {
      errores.push('El documento es requerido');
    }
    
    if (!this.isValidTelefono()) {
      errores.push('El teléfono es requerido');
    }
    
    if (!this.isValidMonto()) {
      errores.push('El monto debe ser un número mayor a 0');
    }
    
    return errores;
  }

  // Método para convertir a objeto plano
  toObject() {
    return {
      documento: this.documento,
      telefono: this.telefono,
      monto: this.monto
    };
  }
}


