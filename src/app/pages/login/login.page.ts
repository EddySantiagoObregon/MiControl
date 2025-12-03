import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  usuario: string = '';
  contrasena: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
  }

  async ingresar() {
    // Login simplificado - solo validar que los campos no estén vacíos
    if (!this.usuario || !this.contrasena) {
      await this.showAlert('Error', 'Por favor completa todos los campos');
      return;
    }

    // Mostrar loading brevemente
    const loading = await this.loadingController.create({
      message: 'Iniciando sesión...',
      duration: 500
    });
    await loading.present();

    // Esperar un momento y navegar
    await new Promise(resolve => setTimeout(resolve, 500));
    await loading.dismiss();
    
    // Navegar directo al menú principal
    await this.router.navigate(['/tabs/home']);
  }

  async olvideContrasena() {
    // Mostrar mensaje simple
    await this.showAlert('Información', 'Esta función estará disponible próximamente');
  }

  registrarme() {
    // Navegar directo al registro
    this.router.navigate(['/register']);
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

