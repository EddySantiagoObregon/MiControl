import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));

// PWA Elements opcional - comentado para evitar errores de compilación
// try {
//   import('@ionic/pwa-elements/loader').then((module) => {
//     module.defineCustomElements(window);
//   }).catch(() => {
//     // PWA Elements no disponible
//   });
// } catch (e) {
//   // PWA Elements no disponible
// }

