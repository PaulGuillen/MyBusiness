---
name: "MiLocal — Graphite Minimal"
description: "Sistema de diseño monocromático de alto contraste para MiLocal, inspirado en el minimalismo suizo y el lujo silencioso para conectar personas y negocios locales en Latinoamérica."
---

## Overview

**MiLocal** es una plataforma digital que conecta a personas con negocios y profesionales locales en Latinoamérica (comenzando por Perú) desde una sola aplicación móvil. Su sistema de diseño encarna el concepto **Graphite Minimal**: una estética estrictamente monocromática que combina el rigor del minimalismo suizo con la calidez y cercanía del comercio local.

El diseño transmite **confianza, profesionalismo, organización, simplicidad y exclusividad** mediante una jerarquía tipográfica impecable, espacio negativo generoso, contraste sutil entre superficies neutras y una ausencia total de ruido visual o colores saturados.

### Do's and Don'ts

- **Do:** Usar exclusivamente la paleta monocromática (blanco, gris perla, gris plomo, negro grafito y carbón) en una proporción aproximada de 70% superficies neutras, 20% tonalidades de gris y 10% contraste negro o blanco.
- **Do:** Usar exclusivamente la familia tipográfica **Inter** y la iconografía **Lucide Icons** con trazos de 1.75 px a 2 px.
- **Do:** Mantener márgenes horizontales de 24 px, botones principales de 56 px de altura con radio de 16 px, y áreas táctiles mínimas de 48 x 48 dp.
- **Don't:** Nunca utilizar colores saturados (verdes, azules, morados, naranjas, amarillos) ni verde militar.
- **Don't:** Nunca utilizar degradados, glassmorphism, neumorphism, efectos de neón, sombras pronunciadas, ilustraciones 3D ni emojis.

## Colors

La paleta es 100% monocromática y garantiza contraste accesible **WCAG AA** en ambos temas. El modo oscuro no es una inversión automática del modo claro: emplea neutros profundos (`#121212`, `#1C1C1C`) para evitar halación en texto claro y adapta sus superficies elevadas con precisión.

```yaml
colors:
  light:
    background: "#F7F7F7"
    on-background: "#1A1A1A"
    surface: "#FFFFFF"
    on-surface: "#1A1A1A"
    surface-elevated: "#FFFFFF"
    surface-secondary: "#F0F0F0"
    primary: "#252525"
    primary-pressed: "#171717"
    primary-soft: "#EBEBEB"
    on-primary: "#FFFFFF"
    text-secondary: "#666666"
    text-disabled: "#A3A3A3"
    border: "#E5E5E5"
    border-active: "#404040"
    icon-primary: "#252525"
    icon-secondary: "#737373"
    selected-surface: "#F0F0F0"
  dark:
    background: "#121212"
    on-background: "#F5F5F5"
    surface: "#1C1C1C"
    on-surface: "#F5F5F5"
    surface-elevated: "#262626"
    surface-secondary: "#242424"
    primary: "#F5F5F5"
    primary-pressed: "#D4D4D4"
    primary-soft: "#303030"
    on-primary: "#171717"
    text-secondary: "#A3A3A3"
    text-disabled: "#737373"
    border: "#333333"
    border-active: "#D4D4D4"
    icon-primary: "#F5F5F5"
    icon-secondary: "#A3A3A3"
    selected-surface: "#303030"
```

## Typography

Se utiliza exclusivamente la familia tipográfica **Inter** en toda la aplicación. Los títulos son cortos, directos y contundentes, evitando párrafos largos para asegurar legibilidad óptima en dispositivos móviles (390 × 844 px) y soporte para escalado accesible.

Icons: Lucide

```yaml
typography:
  display:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.8px
  display-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.8px
  heading:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.8px
  subheading:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.4px
  body:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  button:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  secondary-action:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  caption:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

El formato móvil de referencia es **390 × 844 px** con diseño adaptable y respeto estricto por las Safe Areas (barra de estado superior y barra de gestos inferior). Todo el sistema espacial se construye sobre una retícula base de **8 px** con márgenes horizontales constantes de **24 px**.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

La profundidad en **Graphite Minimal** se logra sin sombras paralelas ni efectos de desenfoque: se construye mediante contraste tonal entre el fondo (`background`), las superficies (`surface` / `surface-elevated`), la tipografía y bordes limpios de **1 px** (`border`).

## Shapes

Las formas combinan geometría suiza con bordes suavemente redondeados que aportan cercanía humana. Los botones principales utilizan un radio de **16 px** y una altura fija de **56 px**. Los indicadores activos adoptan forma de cápsula (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son sobrias, precisas y funcionales (250–300 ms). En el Splash Screen, el isotipo aparece gradualmente con una escala sutil de `0.95` a `1`. En el Onboarding, los cambios de página, el indicador de progreso y el ligero efecto de presión en los botones (`scale(0.98)`) respetan siempre la preferencia del sistema `prefers-reduced-motion`.

```yaml
motion:
  splash-reveal:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  page-transition:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  button-press:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tono de voz:** Cercano, claro, confiable y profesional en español latinoamericano (tuteo natural: *"Descubre tu zona"*, *"Tu negocio, en tus manos"*). Sin tecnicismos innecesarios ni exageraciones publicitarias.
- **Capitalización:** Tipo oración (*Sentence case*) en títulos, subtítulos, descripciones y botones.
- **Concisión:** Títulos de máximo 2 líneas y descripciones de máximo 3 líneas con ancho de lectura cercano a 320 px.
- **Acciones:** Verbos directos e imperativos (*Continuar*, *Comenzar*, *Omitir*, *Inicia sesión*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
