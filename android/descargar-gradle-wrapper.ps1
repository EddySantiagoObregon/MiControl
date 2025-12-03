# Script para descargar gradle-wrapper.jar
Write-Host "Descargando gradle-wrapper.jar..." -ForegroundColor Yellow

$gradleWrapperUrl = "https://raw.githubusercontent.com/gradle/gradle/v8.0.0/gradle/wrapper/gradle-wrapper.jar"
$wrapperDir = "gradle\wrapper"
$wrapperJar = "$wrapperDir\gradle-wrapper.jar"

# Crear directorio si no existe
New-Item -ItemType Directory -Force -Path $wrapperDir | Out-Null

try {
    # Intentar descargar con PowerShell
    Write-Host "Intentando descargar desde GitHub..." -ForegroundColor Cyan
    Invoke-WebRequest -Uri $gradleWrapperUrl -OutFile $wrapperJar -ErrorAction Stop
    Write-Host "✅ gradle-wrapper.jar descargado exitosamente" -ForegroundColor Green
    Write-Host "Ubicación: $(Resolve-Path $wrapperJar)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Error descargando: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "`nAlternativa:" -ForegroundColor Yellow
    Write-Host "1. Ve a: https://github.com/gradle/gradle/releases" -ForegroundColor White
    Write-Host "2. Descarga gradle-8.0-bin.zip" -ForegroundColor White
    Write-Host "3. Extrae gradle/wrapper/gradle-wrapper.jar" -ForegroundColor White
    Write-Host "4. Colócalo en: android\gradle\wrapper\gradle-wrapper.jar" -ForegroundColor White
    Write-Host "`nO usa Android Studio que descargará Gradle automáticamente." -ForegroundColor Cyan
}


