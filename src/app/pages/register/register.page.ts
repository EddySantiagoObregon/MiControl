import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {
  nombre: string = '';
  email: string = '';
  contrasena: string = '';
  confirmarContrasena: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
  }

  async registrar() {
    // Validaciones básicas
    if (!this.nombre || !this.email || !this.contrasena || !this.confirmarContrasena) {
      this.showAlert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (this.contrasena !== this.confirmarContrasena) {
      this.showAlert('Error', 'Las contraseñas no coinciden');
      return;
    }

    // Loading breve
    const loading = await this.loadingController.create({
      message: 'Registrando...',
      duration: 500
    });
    await loading.present();

    // Esperar y navegar
    await new Promise(resolve => setTimeout(resolve, 500));
    await loading.dismiss();
    
    await this.showAlert('Éxito', 'Registro exitoso. Bienvenido a MiControl', () => {
      this.router.navigate(['/tabs/home']);
    });
  }

  volver() {
    this.router.navigate(['/login']);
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
}

