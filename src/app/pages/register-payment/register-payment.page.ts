import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { FinancialService, Transaction, Category } from '../../services/financial.service';

@Component({
  selector: 'app-register-payment',
  templateUrl: './register-payment.page.html',
  styleUrls: ['./register-payment.page.scss'],
})
export class RegisterPaymentPage implements OnInit {
  tipoPago: string = '';
  montoDeuda: number = 0;
  totalPagado: number = 0;
  categorias: Category[] = [];
  categoriaSeleccionada: string = '';
  descripcion: string = '';

  constructor(
    private router: Router,
    private financialService: FinancialService,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
    this.loadCategories();
  }

  async loadCategories() {
    try {
      this.categorias = await this.financialService.getCategories();
      // Filtrar solo categorías de egresos
      this.categorias = this.categorias.filter(c => c.tipo === 'egreso');
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  }

  seleccionarTipoPago(tipo: string) {
    this.tipoPago = tipo;
    this.categoriaSeleccionada = tipo;
    // Cargar monto de deuda si existe
    this.loadMontoDeuda();
  }

  async loadMontoDeuda() {
    // Buscar transacciones pendientes de esta categoría
    const transactions = await this.financialService.getTransactions();
    const pendiente = transactions.find(t => 
      t.categoria === this.tipoPago && 
      t.tipo === 'egreso' &&
      new Date(t.fecha) > new Date()
    );
    
    if (pendiente) {
      this.montoDeuda = pendiente.monto;
      this.totalPagado = this.montoDeuda; // Por defecto, pago completo
    }
  }

  async registrar() {
    if (!this.tipoPago || !this.montoDeuda || !this.totalPagado) {
      this.showAlert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (this.totalPagado > this.montoDeuda) {
      this.showAlert('Error', 'El monto pagado no puede ser mayor a la deuda');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Registrando pago...'
    });
    await loading.present();

    try {
      const transaction: Transaction = {
        tipo: 'egreso',
        monto: this.totalPagado,
        descripcion: this.descripcion || `Pago de ${this.tipoPago}`,
        fecha: new Date(),
        categoria: this.tipoPago,
        userId: '' // Se asignará en el servicio
      };

      await this.financialService.addTransaction(transaction);
      await loading.dismiss();
      this.showAlert('Éxito', 'Pago registrado correctamente', () => {
        this.router.navigate(['/tabs/home']);
      });
    } catch (error: any) {
      await loading.dismiss();
      this.showAlert('Error', 'No se pudo registrar el pago');
    }
  }

  volver() {
    this.router.navigate(['/tabs/home']);
  }

  async showAlert(header: string, message: string, callback?: () => void) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: 'OK',
          handler: callback
        }
      ]
    });
    await alert.present();
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  }
}

