## Why

El escritorio simulado no tiene ningún punto de entrada que oriente al usuario sobre qué es la obra y qué puede explorar. Una ventana README que se abra automáticamente al iniciar sesión resuelve esto y además sirve como base para un futuro changelog integrado en el sistema.

## What Changes

- Se agrega un prop `readOnly` al componente `Notepad.jsx` para soportar modo de solo lectura.
- Se añade el estado `ReadmeExpand` en `App.jsx` y se expone vía contexto.
- Se crea el archivo de contenido `src/readmeContent.js` con el texto de bienvenida y changelog inicial.
- Al hacer login exitoso, la ventana README se abre automáticamente.
- La ventana es draggable, minimizable, maximizable y cerrable — igual que el resto de las ventanas del sistema.

## Capabilities

### New Capabilities

- `readme-welcome-window`: Ventana README de solo lectura que se auto-abre al login, con contenido de bienvenida y changelog.

### Modified Capabilities

- `notepad-component`: El componente `Notepad.jsx` recibe un nuevo prop `readOnly` que convierte el textarea en solo lectura cuando es `true`.

## Impact

- `src/apps/notepad/Notepad.jsx`: se agrega soporte para prop `readOnly`.
- `src/App.jsx`: nuevo estado `ReadmeExpand`, nueva instancia de `<Notepad>` con props, `useEffect` para auto-apertura al login.
- `src/readmeContent.js` (nuevo): contenido del README de bienvenida.
- Sin nuevas dependencias. Sin cambios en CSS ni en la estructura de carpetas existente.
