# Ejecutar MyBusiness y generar APK en Android

Usa PowerShell en Windows. Ejecuta los comandos desde la raíz del proyecto, donde está `package.json`. En cada terminal puedes llegar con este comando.

```powershell
Set-Location 'D:\Proyectos\ProyectosReactNative\MyBusiness'
```

## Preparación inicial

Este equipo ya tiene las dependencias instaladas. En una copia nueva usa Node.js 22.13 o superior de la serie 22, JDK 21 y el SDK de Android con plataforma 37, Build Tools 37.0.0 y NDK 28.2.13676358. Ejecuta `npm.cmd ci` para instalar las versiones de `package-lock.json`.

Si Gradle indica `SDK location not found`, configura la ruta del SDK en la terminal donde vas a compilar.

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
```

## Ejecutar la app durante el desarrollo

1. [Inicia el Pixel 10a sin abrir Android Studio](emulador-android.md) y espera a que termine de arrancar.
2. En la **terminal 1**, inicia Metro y déjalo activo.

   ```powershell
   npm.cmd start
   ```

3. En la **terminal 2**, con el Pixel como único dispositivo conectado, compila, instala y abre la app.

   ```powershell
   npm.cmd run android -- --no-packager --active-arch-only
   ```

La opción `--active-arch-only` compila para la arquitectura del dispositivo activo. Si tienes varios dispositivos conectados, usa `npm.cmd run android -- --no-packager --list-devices` y selecciona el Pixel.

Edita [App.jsx](../App.jsx) y guarda para ver los cambios. Si la app no conecta con Metro, comprueba que siga activo en la terminal 1 y ejecuta `adb -e reverse tcp:8081 tcp:8081`. Recarga con `r` en Metro. Para detener Metro, pulsa `Ctrl+C`.

## Generar un APK

Puedes compilar sin abrir el emulador ni iniciar Metro. Elige una variante según el uso.

### Debug para el Pixel 10a

```powershell
.\android\gradlew.bat -p android :app:assembleDebug -PreactNativeArchitectures=x86_64
```

Archivo generado en `android\app\build\outputs\apk\debug\app-debug.apk`. Necesita Metro para cargar el código JavaScript. Este comando limita el APK a `x86_64`. Para incluir las demás arquitecturas del proyecto, omite `-PreactNativeArchitectures=x86_64`.

### Release para probar sin Metro

```powershell
.\android\gradlew.bat -p android :app:assembleRelease
```

Archivo generado en `android\app\build\outputs\apk\release\app-release.apk`. Incluye el JavaScript y los recursos de la app.

**Antes de publicar**, configura una firma de producción. Actualmente [android/app/build.gradle](../android/app/build.gradle) usa `signingConfigs.debug` también para `release`. Usa este APK solo para pruebas internas.

## Instalar un APK en el Pixel 10a

Con el Pixel como único emulador abierto, elige **uno** de estos comandos según el archivo generado. La opción `-r` permite actualizar una instalación con firma compatible conservando sus datos.

```powershell
adb -e install -r .\android\app\build\outputs\apk\debug\app-debug.apk
```

```powershell
adb -e install -r .\android\app\build\outputs\apk\release\app-release.apk
```

Cuando aparezca `Success`, abre MyBusiness desde el emulador o desde PowerShell.

```powershell
adb -e shell am start -n com.mybusiness/.MainActivity
```

Si aparece `INSTALL_FAILED_NO_MATCHING_ABIS`, vuelve a generar el APK para `x86_64`. Un APK exclusivo para ARM64 no es la opción adecuada para este Pixel virtual.
