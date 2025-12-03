import { Component, Input, OnInit } from '@angular/core';
import { ModalController, AlertController, LoadingController } from '@ionic/angular';
import { FinancialService, Goal } from '../../services/financial.service';

@Component({
  selector: 'app-add-goal-modal',
  templateUrl: './add-goal-modal.component.html',
  styleUrls: ['./add-goal-modal.component.scss'],
})
export class AddGoalModalComponent implements OnInit {
  @Input() goal?: Goal;

  nombre: string = '';
  montoObjetivo: number = 0;
  fechaLimite: string = '';
  tipo: 'ahorro' | 'gasto' = 'ahorro';
  minDate: string = new Date().toISOString().split('T')[0];

  constructor(
    private modalController: ModalController,
    private financialService: FinancialService,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
    if (this.goal) {
      this.nombre = this.goal.nombre;
      this.montoObjetivo = this.goal.montoObjetivo;
      this.fechaLimite = this.goal.fechaLimite.toISOString().split('T')[0];
      this.tipo = this.goal.tipo;
    } else {
      // Fecha límite por defecto: 1 mes desde hoy
      const fecha = new Date();
      fecha.setMonth(fecha.getMonth() + 1);
      this.fechaLimite = fecha.toISOString().split('T')[0];
    }
  }

  async guardar() {
    if (!this.nombre.trim() || !this.montoObjetivo || !this.fechaLimite) {
      this.showAlert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (this.montoObjetivo <= 0) {
      this.showAlert('Error', 'El monto objetivo debe ser mayor a cero');
      return;
    }

    const fechaLimiteDate = new Date(this.fechaLimite);
    if (fechaLimiteDate < new Date()) {
      this.showAlert('Error', 'La fecha límite no puede ser anterior a hoy');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando...'
    });
    await loading.present();

    try {
      const goal: Goal = {
        nombre: this.nombre.trim(),
        montoObjetivo: this.montoObjetivo,
        montoActual: this.goal?.montoActual || 0,
        fechaLimite: fechaLimiteDate,
        tipo: this.tipo,
        userId: '',
        activa: true
      };

      if (this.goal && this.goal.id) {
        await this.financialService.updateGoal(this.goal.id, goal);
      } else {
        await this.financialService.addGoal(goal);
      }

      await loading.dismiss();
      await this.modalController.dismiss({ saved: true });
    } catch (error) {
      await loading.dismiss();
      this.showAlert('Error', 'No se pudo guardar la meta');
    }
  }

  cancelar() {
    this.modalController.dismiss();
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}

