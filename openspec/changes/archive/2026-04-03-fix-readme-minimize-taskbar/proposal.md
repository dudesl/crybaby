## Why

Al minimizar la ventana README, desaparece sin dejar botón en la barra de tareas. El `useEffect` que auto-abre la ventana al login llama directamente a `setReadmeExpand`, omitiendo `handleShow` — la función que registra la ventana en el array `tap` que usa el Footer para renderizar los botones de la barra.

## What Changes

- El `useEffect` de auto-apertura en `App.jsx` reemplaza `setReadmeExpand(...)` por `handleShow('Readme')`, que abre la ventana Y la registra en `tap`.

## Capabilities

### New Capabilities

<!-- Sin capacidades nuevas -->

### Modified Capabilities

- `readme-welcome-window`: La ventana README ahora se registra correctamente en el taskbar al abrirse automáticamente, permitiendo minimizar y restaurar desde la barra.

## Impact

- Solo `src/App.jsx`, una línea en el `useEffect` de login. Sin cambios en otros archivos.
