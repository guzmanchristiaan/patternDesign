# Workshop: Adapter + Factory Function

Ejercicio de refactorización en TypeScript: un `switch` de notificaciones
(email, SMS y Slack) que se convierte en adaptadores y una función fábrica.

## Requisitos

- [Node.js](https://nodejs.org) (incluye `npm`)
- Un editor, por ejemplo VS Code

No necesitas instalar Deno globalmente: el proyecto lo trae como dependencia de desarrollo.

## Instalación

Clona el repositorio, entra a la carpeta del proyecto e instala las dependencias:

```bash
git clone https://github.com/guzmanchristiaan/patternDesign.git
cd patternDesign
npm i
```

`npm i` descarga Deno en `node_modules/` para que todo el equipo use la misma versión.

## Ejecutar el ejercicio

Desde la carpeta del proyecto:

```bash
npm start
```

Este comando ejecuta `deno run main.ts`.

Para que se vuelva a ejecutar cada vez que guardas:

```bash
npm run watch
```

Para revisar los tipos sin ejecutar:

```bash
npm run check
```

También puedes usar Deno directamente con `npx`, por ejemplo `npx deno run main.ts`.

## Scripts disponibles

| Comando            | Qué hace                                  |
| ------------------ | ----------------------------------------- |
| `npm start`        | Ejecuta `main.ts` con Deno                |
| `npm run watch`    | Ejecuta `main.ts` y lo vuelve a correr al guardar |
| `npm run check`    | Revisa los tipos de `main.ts` sin ejecutarlo |

## Qué se pide

1. Diagnosticar el código legacy, sin escribir código.
2. Crear la interfaz `Notifier` y un adaptador por SDK.
3. Escribir `createNotifier(channel)` y dejar `sendAlert` en una línea.
4. Escribir `withFallback(...notifiers)`.

## Cómo saber que está bien

- Las cuatro primeras salidas del `main` son `true`, `true`, `true`, `false`.
- En la prueba de fallback aparece una sola línea `[SMS]` y ninguna `[EMAIL]`.
