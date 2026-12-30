# MyBusiness

Proyecto de React Native CLI 0.89.1 con React 19.3 y TypeScript estricto. [App.tsx](./App.tsx) inicia la presentación de MiLocal y las tres páginas de bienvenida. Los colores siguen el tema del dispositivo.

## Splash y onboarding

Las pantallas se encuentran en [splash](src/features/splash/) y [onboarding](src/features/onboarding/). Las ilustraciones provienen de [Stitch](docs/stitch_milocal_minimalist_mobile_ui/). La fuente Inter se incluye en [assets/fonts](src/assets/fonts/) con su licencia.

Usa «Continuar» o desliza para navegar. «Omitir» salta al último paso. Los botones de acceso muestran un aviso hasta que se implemente autenticación. En esta etapa el recorrido se muestra en cada inicio.

## Arquitectura base

- `src/app/` para inicialización, configuración, navegación, proveedores e inyección de dependencias.
- `src/core/` para servicios y contratos transversales.
- `src/designSystem/` para componentes visuales, tokens y temas.
- `src/features/` para los módulos funcionales. La carpeta `auth/` muestra la organización en `data`, `domain`, `presentation` y `di`.
- `src/shared/` para utilidades reutilizables entre módulos.
- `src/assets/` para fuentes, imágenes y animaciones.

El alias `@/` apunta a `src/`. Las carpetas vacías se conservan en Git mediante `.gitkeep`.

## Desarrollo

Usa Node.js 22.13 o posterior de la serie 22. Para instalar las dependencias en una copia nueva, ejecuta `npm ci`.

Inicia Metro con `npm start`. En otra terminal, desde la raíz del proyecto, ejecuta el comando de tu plataforma.

### Android

- [Iniciar el Pixel 10a sin abrir Android Studio](docs/emulador-android.md)
- [Ejecutar MyBusiness, generar APK e instalarlos](docs/android.md)

### iOS

En macOS con Xcode y Bundler, instala las dependencias nativas y abre el simulador.

```sh
bundle install
cd ios
bundle exec pod install
cd ..
npm run ios
```

## Verificación

- `npm test` ejecuta las pruebas de Jest.
- `npm run lint` revisa el código con ESLint.
- `npm run typecheck` valida tipos e imports.
- `npm run test:coverage` mide la cobertura de las pruebas.
- `npm run format` aplica Prettier. En VS Code instala la extensión Prettier y usa Alt + Shift + F para un solo archivo.
- `npm run format:check` comprueba el formato sin modificar archivos.
