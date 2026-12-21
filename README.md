# Workshop: Adapter + Factory Function

Ejercicio de refactorización en TypeScript: un `switch` de notificaciones
(email, SMS y Slack) que se convierte en adaptadores y una función fábrica.

## Requisitos

- [Deno](https://deno.com) instalado
- Un editor, por ejemplo VS Code

## Instalar Deno

**Windows (PowerShell):**

```powershell
irm https://deno.land/install.ps1 | iex
```

**macOS o Linux:**

```bash
curl -fsSL https://deno.land/install.sh | sh
```

Cierra y abre la terminal, y verifica la instalación:

```bash
deno --version
```

## Ejecutar el ejercicio

Desde la carpeta del proyecto:

```bash
deno run notificaciones.ts
```

Para que se vuelva a ejecutar cada vez que guardas:

```bash
deno run --watch notificaciones.ts
```

Para revisar los tipos sin ejecutar:

```bash
deno check notificaciones.ts
```

## Qué se pide

1. Diagnosticar el código legacy, sin escribir código.
2. Crear la interfaz `Notifier` y un adaptador por SDK.
3. Escribir `createNotifier(channel)` y dejar `sendAlert` en una línea.
4. Escribir `withFallback(...notifiers)`.

## Cómo saber que está bien

- Las cuatro primeras salidas del `main` son `true`, `true`, `true`, `false`.
- En la prueba de fallback aparece una sola línea `[SMS]` y ninguna `[EMAIL]`.
