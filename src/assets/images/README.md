# Guía de Imágenes - MiControl

## Estructura de Carpetas

```
src/assets/images/
├── icons/          → Iconos pequeños de la app
├── logos/          → Logotipos de la aplicación
├── backgrounds/    → Imágenes de fondo
└── categories/     → Iconos de categorías financieras
```

## Cómo Usar las Imágenes

### En HTML:
```html
<!-- Ruta absoluta desde src -->
<img src="assets/images/logos/logo.png" alt="Logo">

<!-- Con Ionic -->
<ion-img src="assets/images/icons/mi-icono.png"></ion-img>

<!-- Como fondo -->
<div [style.background-image]="'url(assets/images/backgrounds/fondo.jpg)'">
</div>
```

### En TypeScript:
```typescript
export class MiComponente {
  imagenUrl = 'assets/images/logos/logo.png';
}
```

### En SCSS/CSS:
```scss
.mi-clase {
  background-image: url('/assets/images/backgrounds/fondo.jpg');
}
```

## Formatos Recomendados

- **Logos e Iconos**: PNG (con transparencia) o SVG
- **Fotografías**: JPG o WebP
- **Fondos**: JPG, PNG o WebP
- **Iconos vectoriales**: SVG (preferible)

## Tamaños Recomendados

- **Logo principal**: 512x512px o 1024x1024px
- **Iconos**: 48x48px, 72x72px, 96x96px, 128x128px
- **Fondos**: 1920x1080px o proporcionales

## Optimización

Antes de agregar imágenes:
1. Comprímelas con herramientas como TinyPNG, ImageOptim o Squoosh
2. Usa formatos modernos como WebP cuando sea posible
3. Considera usar SVG para iconos y logos (son escalables y más pequeños)

## Ejemplos de Uso Específicos

### Para íconos de categorías financieras:
```html
<ion-icon *ngIf="!categoriaPersonalizada" [name]="icono"></ion-icon>
<img *ngIf="categoriaPersonalizada" [src]="'assets/images/categories/' + icono + '.png'" />
```

### Para logo en splash screen:
```html
<img src="assets/images/logos/logo-splash.png" class="splash-logo" />
```

### Para avatar de usuario:
```html
<ion-avatar>
  <img [src]="usuario.foto || 'assets/images/icons/avatar-default.png'" />
</ion-avatar>
```

