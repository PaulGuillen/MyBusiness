# Iniciar el Pixel 10a sin abrir Android Studio

En este equipo, el dispositivo **Pixel 10a** aparece en el SDK como `Pixel_10a`. Usa Android 17, API 37.2 y arquitectura `x86_64`. Ya está creado.

## Inicio rápido

Abre PowerShell en cualquier carpeta y ejecuta lo siguiente una sola vez por sesión de trabajo.

```powershell
Start-Process -FilePath "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -ArgumentList '-avd', 'Pixel_10a'
```

El emulador se abre en su propia ventana. Puedes seguir usando la misma terminal. Si ya está abierto, pasa directamente a la comprobación.

## Comprobar que terminó de arrancar

```powershell
adb devices
adb -e emu avd name
adb -e shell getprop sys.boot_completed
```

Espera a que el estado sea `device`, el nombre sea `Pixel_10a` y el último comando devuelva `1`. Si todavía aparece `offline` o el último comando sale vacío, espera unos segundos y repite la comprobación.

La opción `-e` selecciona el único emulador abierto. Si hay varios, usa el identificador que muestra `adb devices` en lugar de `-e`. Por ejemplo, `adb -s emulator-5554 emu avd name` permite comprobar cuál es el Pixel antes de instalar o cerrar nada.

Ya puedes [ejecutar MyBusiness o generar un APK](android.md).

## Apagar el emulador

Cierra su ventana o ejecuta este comando si es el único emulador abierto.

```powershell
adb -e emu kill
```

## Si no arranca

- **Nombre incorrecto.** Lista los dispositivos virtuales y copia el nombre exacto, incluidos los guiones bajos.

  ```powershell
  & "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -list-avds
  ```

- **Se queda en el logotipo.** Cierra la instancia anterior y arranca sin cargar el estado guardado. Esto conserva las aplicaciones y los datos.

  ```powershell
  Start-Process -FilePath "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -ArgumentList '-avd', 'Pixel_10a', '-no-snapshot-load'
  ```

- **PowerShell no reconoce `adb`.** Agrega las herramientas del SDK a la sesión actual y vuelve a ejecutar `adb devices`.

  ```powershell
  $env:Path = "$env:LOCALAPPDATA\Android\Sdk\platform-tools;$env:Path"
  ```
