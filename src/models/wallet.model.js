export class Wallet {
  constructor(data = {}) {
    this.usuario_id = data.usuario_id || '';
    this.saldo = data.saldo || 0;
    this.moneda = data.moneda || 'COP';
    this.estado = data.estado || 'activo';
  }

  // Método para verificar si hay saldo suficiente
  tieneSaldoSuficiente(monto) {
    return this.saldo >= monto;
  }

  // Método para agregar saldo
  agregarSaldo(monto) {
    if (monto > 0) {
      this.saldo += monto;
      return true;
    }
    return false;
  }

  // Método para retirar saldo
  retirarSaldo(monto) {
    if (this.tieneSaldoSuficiente(monto)) {
      this.saldo -= monto;
      return true;
    }
    return false;
  }

  // Método para verificar si la wallet está activa
  estaActiva() {
    return this.estado === 'activo';
  }

  // Método para formatear saldo
  getSaldoFormateado() {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: this.moneda
    }).format(this.saldo);
  }

  // Método para convertir a objeto plano
  toObject() {
    return {
      usuario_id: this.usuario_id,
      saldo: this.saldo,
      moneda: this.moneda,
      estado: this.estado
    };
  }
}


