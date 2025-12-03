# Proyecto Android - MiControl

## ✅ Proyecto Creado Exitosamente

El proyecto Android ha sido creado y está listo para construir el APK.

## 📱 Próximos Pasos para Generar el APK

### Opción 1: Usar Android Studio (Recomendado)

1. **Instala Android Studio** si no lo tienes:
   - Descarga desde: https://developer.android.com/studio
   - Instala siguiendo el asistente

2. **Abre el Proyecto**:
   - Abre Android Studio
   - File > Open
   - Selecciona la carpeta `android` de este proyecto
   - Espera a que Gradle sincronice (puede tardar varios minutos la primera vez)

3. **Descarga el SDK**:
   - Android Studio te pedirá descargar el SDK si no está instalado
   - Acepta las descargas necesarias

4. **Construye el APK**:
   - Ve a: **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**
   - Espera a que termine la compilación (puede tardar varios minutos)
   - Cuando termine, verás una notificación
   - Haz clic en **"locate"** para abrir la carpeta del APK

### Opción 2: Usar Gradle desde Línea de Comandos

Si tienes Android SDK instalado:

```bash
cd android

# Primera vez: Descargar Gradle wrapper
gradle wrapper

# Construir APK Debug
.\gradlew.bat assembleDebug

# O APK Release
.\gradlew.bat assembleRelease
```

## 📍 Ubicación del APK

Una vez generado, el APK estará en:

### APK de Debug (para pruebas):
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### APK de Release (para producción):
```
android/app/build/outputs/apk/release/app-release.apk
```

## ⚙️ Configuración del Proyecto

- **Package Name**: `com.micontrol.app`
- **App Name**: `MiControl`
- **Min SDK**: 22 (Android 5.1)
- **Target SDK**: 34 (Android 14)
- **Version**: 1.0.0

## 🔧 Archivos Importantes

- `AndroidManifest.xml`: Configuración de la app
- `MainActivity.java`: Actividad principal con WebView
- `build.gradle`: Configuración de construcción
- `assets/`: Archivos web de la aplicación (index.html, etc.)

## ⚠️ Notas

- El primer build puede tardar **10-20 minutos** mientras Gradle descarga dependencias
- Necesitas conexión a internet para la primera construcción
- El tamaño del APK será aproximadamente **5-15 MB**

## 🚀 Instalar el APK

1. Habilita **"Orígenes desconocidos"** en tu dispositivo Android:
   - Configuración > Seguridad > Instalar apps desde fuentes desconocidas

2. Transfiere el APK a tu dispositivo (USB, email, Google Drive, etc.)

3. Abre el archivo APK e instálalo

## 📝 Personalización

### Cambiar el ícono de la app:
- Reemplaza los archivos en `app/src/main/res/mipmap-*/ic_launcher.png`
- O usa Android Asset Studio: https://romannurik.github.io/AndroidAssetStudio/

### Cambiar el nombre de la app:
- Edita `app/src/main/res/values/strings.xml`

### Cambiar colores:
- Edita `app/src/main/res/values/colors.xml`


