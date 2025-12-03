import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage {
  userName: string = 'Eddy Santiago';
  userEmail: string = 'eddy@poligran.edu.co';
  goals: any[] = [];

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {
    console.log('ProfilePage - Datos quemados');
  }

  agregarMeta() {
    console.log('Agregar meta');
  }

  getProgressPercentage(goal: any): number {
    return 0;
  }

  async cerrarSesion() {
    const alert = await this.alertController.create({
      header: 'Cerrar Sesión',
      message: '¿Estás seguro?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Cerrar Sesión',
          handler: () => {
            this.router.navigate(['/login']);
          }
        }
      ]
    });
    await alert.present();
  }

  formatCurrency(amount: number): string {
    return '$' + amount.toLocaleString('es-CO');
  }
}
