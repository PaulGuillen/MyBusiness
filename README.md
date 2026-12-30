# MyBusiness

Proyecto de React Native CLI con JavaScript y JSX. La pantalla inicial está en [App.jsx](./App.jsx).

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
