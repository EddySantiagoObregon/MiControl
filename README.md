# MiControl - Aplicación Móvil de Gestión Financiera

MiControl es una aplicación móvil multiplataforma desarrollada con Ionic y Angular que permite a los usuarios gestionar, clasificar y analizar sus ingresos y gastos mensuales mediante herramientas de visualización y notificación inteligente.

## Características

- ✅ Registro de ingresos y egresos con descripción, monto, fecha y categoría
- ✅ Gestión de categorías y subcategorías personalizadas
- ✅ Reportes gráficos del comportamiento financiero mensual
- ✅ Sistema de metas de ahorro personalizadas
- ✅ Autenticación segura de usuarios
- ✅ Sincronización con Firebase
- ✅ Funcionamiento offline con almacenamiento local
- ✅ Interfaz intuitiva y responsiva

## Tecnologías

- **Framework**: Ionic 7 + Angular 17
- **Base de datos**: Firebase Firestore
- **Autenticación**: Firebase Authentication
- **Almacenamiento Local**: @ionic/storage-angular
- **Gráficos**: Chart.js
- **Capacitor**: Para funcionalidades nativas

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
```bash
npm install
```

3. Configurar Firebase:
   - Editar `src/environments/environment.ts` con tus credenciales de Firebase

4. Ejecutar la aplicación:
```bash
ionic serve
```

## Construcción para Android

```bash
ionic build
npx cap add android
npx cap sync
npx cap open android
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/         # Componentes reutilizables
│   ├── pages/              # Páginas de la aplicación
│   │   ├── splash/         # Pantalla de inicio
│   │   ├── login/          # Pantalla de login
│   │   ├── register/       # Pantalla de registro
│   │   ├── home/           # Dashboard principal
│   │   ├── categories/     # Gestión de categorías
│   │   ├── reports/        # Reportes y gráficos
│   │   └── profile/        # Perfil y metas
│   ├── services/           # Servicios (Auth, Financial)
│   └── tabs/               # Navegación por tabs
├── environments/           # Configuración de entornos
└── theme/                  # Estilos globales
```

## Requerimientos Funcionales Implementados

- ✅ RF01: Registro de ingresos y egresos
- ✅ RF02: Gestión de categorías y subcategorías
- ✅ RF03: Reportes gráficos mensuales
- ✅ RF04: Sistema de notificaciones (base implementada)
- ✅ RF05: Metas de ahorro personalizadas
- ✅ RF06: Autenticación de usuarios
- ✅ RF07: Sincronización con Firebase
- ✅ RF08: Modo offline

## Autores

Desarrollado para proyecto universitario

