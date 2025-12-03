import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
})
export class AppComponent {
  constructor(private platform: Platform) {
    this.initializeApp();
  }

  async initializeApp() {
    if (this.platform.is('capacitor')) {
      try {
        const statusBarModule = await import('@capacitor/status-bar');
        await statusBarModule.StatusBar.setStyle({ style: statusBarModule.Style.Light });
      } catch (e) {
        // StatusBar no disponible
        console.log('StatusBar no disponible:', e);
      }
      // SplashScreen no disponible sin Capacitor instalado
      // try {
      //   const splashModule = await import('@capacitor/splash-screen').catch(() => null);
      //   if (splashModule) {
      //     await splashModule.SplashScreen.hide();
      //   }
      // } catch (e) {
      //   // SplashScreen no disponible - ignorar
      // }
    }
  }
}

