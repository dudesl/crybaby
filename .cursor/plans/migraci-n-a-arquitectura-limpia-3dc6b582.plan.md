<!-- 3dc6b582-9dbc-4191-b36e-8b42dfde05fd 2a5dc683-83aa-41f3-bf54-055afab6125c -->
# Plan de Migración a Arquitectura Limpia

## Objetivos

- Reducir `App.jsx` de ~2000 líneas a ~100 líneas
- Crear sistema de registro de aplicaciones escalable
- Separar contextos por dominio
- Organizar código por features/modulos
- Facilitar agregar nuevas aplicaciones

## Fase 1: Scaffolding y Estructura Base

### 1.1 Crear nueva estructura de carpetas

- Crear `src/core/window-manager/` (mover `useWindowManager.js` aquí)
- Crear `src/core/desktop/`
- Crear `src/core/context/` con subcarpetas para cada contexto
- Crear `src/core/hooks/` para hooks compartidos
- Crear `src/apps/registry/` para registro de apps
- Crear `src/apps/base/` para componentes base
- Crear `src/apps/[feature]/` para cada aplicación (poem, minesweeper, mail, etc.)
- Crear `src/services/` con subcarpetas (localStorage, websocket, fileSystem)
- Crear `src/components/ui/` para componentes UI reutilizables
- Crear `src/components/desktop/` para componentes del escritorio
- Crear `src/components/system/` para componentes del sistema
- Crear `src/utils/` y mover `src/components/function/` aquí

### 1.2 Crear servicios base

- **`src/services/localStorage/storageService.js`**: Servicio para manejar localStorage con métodos get/set/remove/clear
- **`src/services/localStorage/storageKeys.js`**: Constantes con todas las keys de localStorage
- **`src/services/websocket/chatService.js`**: Extraer lógica de WebSocket de App.jsx
- **`src/services/fileSystem/fileSystemService.js`**: Servicio para gestión de iconos y carpetas

### 1.3 Crear sistema de registro de aplicaciones

- **`src/apps/registry/appTypes.js`**: Definir tipos y constantes (WINDOW_APP, FOLDER_APP, STANDALONE_APP)
- **`src/apps/registry/appRegistry.js`**: 
- Crear objeto `appRegistry` con tres categorías: `windowApps`, `folderApps`, `standaloneApps`
- Migrar configuración de apps desde `ObjectState()` en App.jsx
- Incluir funciones `getAppConfig()`, `registerApp()`, `getAllApps()`
- Mapear iconos desde `icon.json` y `imageMapping()`

## Fase 2: Separación de Contextos

### 2.1 Crear contextos individuales

- **`src/core/context/DesktopContext.js`**: Estado del escritorio (iconos, carpetas, drag & drop)
- **`src/core/context/WindowContext.js`**: Estado de ventanas (z-index, focus, expand states)
- **`src/core/context/SettingsContext.js`**: Configuraciones (background, theme, icon size, etc.)
- **`src/core/context/ChatContext.js`**: Estado de chat y WebSocket
- **`src/core/context/SystemContext.js`**: Estado del sistema (login, shutdown, notifications)

### 2.2 Crear hooks personalizados para cada contexto

- **`src/core/hooks/useDesktop.js`**: Hook para gestión de escritorio
- **`src/core/hooks/useWindows.js`**: Hook para gestión de ventanas
- **`src/core/hooks/useSettings.js`**: Hook para configuraciones
- **`src/core/hooks/useChat.js`**: Hook para chat
- **`src/core/hooks/useSystem.js`**: Hook para sistema

### 2.3 Crear provider combinado

- **`src/core/context/index.js`**: `AppProviders` que combina todos los providers
- Mantener compatibilidad con el contexto actual durante la migración

## Fase 3: Sistema de Gestión de Aplicaciones

### 3.1 Crear hook de gestión de apps

- **`src/core/hooks/useAppManager.js`**: 
- Integrar con `useWindowManager`
- Función `openApp(appId, props)` que determina tipo y abre apropiadamente
- Función `closeApp(appId)`
- Función `getAppState(appId)`

### 3.2 Crear componente base para apps

- **`src/apps/base/BaseApp.jsx`**: Componente wrapper que usa `Window` component
- **`src/apps/base/useApp.js`**: Hook base para apps

### 3.3 Migrar aplicaciones existentes

- **`src/apps/poem/`**: 
- Mover `PoemContent.jsx` aquí
- Crear `PoemApp.jsx` que usa BaseApp
- Crear `index.js` con configuración de registro
- **`src/apps/minesweeper/`**: Similar estructura
- **`src/apps/mail/`**: Similar estructura
- Crear estructura similar para: Resume, Project, MyComputer, Paint, Picture, etc.

## Fase 4: Refactorización de Componentes

### 4.1 Mover componentes UI

- Mover `Window.jsx` a `src/components/ui/Window/Window.jsx`
- Crear `src/components/ui/Button/`, `src/components/ui/Icon/` si es necesario

### 4.2 Organizar componentes del escritorio

- Mover `Dragdrop.jsx` a `src/components/desktop/Dragdrop.jsx`
- Crear `src/components/desktop/DesktopIcon/DesktopIcon.jsx` (extraer lógica de iconos)
- Mover `Footer.jsx` a `src/components/desktop/Taskbar/Taskbar.jsx` (renombrar)
- Crear `src/components/desktop/StartMenu/StartMenu.jsx` (extraer de Footer)

### 4.3 Organizar componentes del sistema

- Mover `Login.jsx` a `src/components/system/Login/Login.jsx`
- Mover `Shutdown.jsx` a `src/components/system/Shutdown/Shutdown.jsx`
- Mover `Notification.jsx` a `src/components/system/Notification/Notification.jsx`
- Mover `RightClickWindows.jsx` a `src/components/system/ContextMenu/ContextMenu.jsx`

### 4.4 Mover funciones utilitarias

- Mover `src/components/function/AppFunctions.js` a `src/utils/functions/appFunctions.js`
- Mover `src/components/function/ClippyFunction.js` a `src/utils/functions/clippyFunction.js`
- Crear `src/utils/constants/` para constantes

## Fase 5: Refactorización de App.jsx

### 5.1 Extraer lógica de estado

- Crear `src/core/desktop/useDesktopState.js`: Extraer toda la lógica de estado del escritorio
- Crear `src/core/desktop/useDesktopActions.js`: Extraer funciones como `handleShow`, `handleDrop`, `handleDragStop`
- Crear `src/core/desktop/Desktop.jsx`: Componente del escritorio

### 5.2 Extraer lógica de ventanas

- Mover lógica de `ObjectState()` a `src/core/window-manager/windowStateManager.js`
- Integrar con el nuevo sistema de registro de apps

### 5.3 Simplificar App.jsx

- Reducir a solo providers y componentes principales
- Eliminar estados locales (mover a contextos/hooks)
- Eliminar funciones (mover a servicios/hooks)

## Fase 6: Migración de Features Específicas

### 6.1 Migrar sistema de carpetas

- Refactorizar `EmptyFolder.jsx` para usar el nuevo sistema de registro
- Crear `src/core/folder-system/FolderManager.jsx`
- Migrar lógica de `UserCreatedFolder` a un servicio

### 6.2 Migrar sistema de iconos

- Crear `src/core/icon-system/IconManager.jsx`
- Extraer lógica de `desktopIcon` state
- Integrar con `icon.json` y el nuevo sistema de registro

### 6.3 Migrar drag & drop

- Crear `src/core/hooks/useDragAndDrop.js`
- Extraer lógica de `handleOnDrag`, `handleDrop`, `handleDragStop`

## Fase 7: Limpieza y Optimización

### 7.1 Eliminar código duplicado

- Buscar y eliminar funciones duplicadas
- Consolidar lógica similar

### 7.2 Actualizar imports

- Actualizar todos los imports en componentes migrados
- Asegurar que no haya imports rotos

### 7.3 Optimización

- Revisar re-renders innecesarios
- Optimizar contextos para evitar propagación excesiva
- Lazy loading de componentes pesados

## Fase 8: Testing y Validación

### 8.1 Verificar funcionalidad

- Probar apertura/cierre de todas las aplicaciones
- Verificar drag & drop
- Verificar persistencia en localStorage
- Verificar sistema de carpetas

### 8.2 Verificar nuevas apps

- Crear una app de ejemplo usando el nuevo sistema
- Verificar que el registro funciona correctamente

## Archivos Clave a Modificar

### Archivos a crear (nuevos)

- `src/core/context/DesktopContext.js`
- `src/core/context/WindowContext.js`
- `src/core/context/SettingsContext.js`
- `src/core/context/index.js`
- `src/apps/registry/appRegistry.js`
- `src/apps/registry/appTypes.js`
- `src/core/hooks/useAppManager.js`
- `src/apps/base/BaseApp.jsx`
- `src/services/localStorage/storageService.js`
- `src/core/desktop/Desktop.jsx`
- `src/core/desktop/useDesktopState.js`

### Archivos a modificar (refactorizar)

- `src/App.jsx` (reducir drásticamente)
- `src/components/Footer.jsx` (mover a Taskbar)
- `src/components/Window.jsx` (mover a ui/Window)
- `src/hooks/useWindowManager.js` (mover a core/window-manager)

### Archivos a mover

- `src/components/function/*` → `src/utils/functions/*`
- `src/components/Window.jsx` → `src/components/ui/Window/Window.jsx`
- `src/components/PoemContent.jsx` → `src/apps/poem/PoemContent.jsx`
- Múltiples componentes a sus nuevas ubicaciones según estructura

## Consideraciones Importantes

1. **Compatibilidad durante migración**: Mantener el código actual funcionando mientras se migra
2. **localStorage**: No cambiar las keys existentes para mantener compatibilidad con datos de usuarios
3. **Estados existentes**: Mapear todos los estados de `App.jsx` a los nuevos contextos
4. **Funciones globales**: Todas las funciones de `App.jsx` deben encontrar su nuevo hogar
5. **Testing incremental**: Probar después de cada fase

## Orden de Ejecución Recomendado

1. Fase 1 (Scaffolding) - Base sólida
2. Fase 2 (Contextos) - Separar estado
3. Fase 3 (Sistema de Apps) - Infraestructura para apps
4. Fase 4 (Componentes) - Organizar componentes
5. Fase 5 (App.jsx) - Refactorizar principal
6. Fase 6 (Features) - Migrar features específicas
7. Fase 7 (Limpieza) - Optimizar
8. Fase 8 (Testing) - Validar todo

### To-dos

- [ ] Crear toda la estructura de carpetas nueva (core/, apps/, services/, utils/, components reorganizados)
- [ ] Crear servicios base: storageService.js, storageKeys.js, chatService.js, fileSystemService.js
- [ ] Crear sistema de registro de aplicaciones: appTypes.js y appRegistry.js con todas las apps existentes
- [ ] Crear contextos separados: DesktopContext, WindowContext, SettingsContext, ChatContext, SystemContext
- [ ] Crear hooks personalizados para cada contexto: useDesktop, useWindows, useSettings, useChat, useSystem
- [ ] Crear useAppManager hook y BaseApp component para gestión de aplicaciones
- [ ] Mover funciones de components/function/ a utils/functions/ y actualizar imports
- [ ] Mover y organizar componentes UI: Window, Button, Icon a components/ui/
- [ ] Mover y organizar componentes del escritorio: Dragdrop, Footer→Taskbar, crear DesktopIcon
- [ ] Mover componentes del sistema: Login, Shutdown, Notification, RightClickWindows a components/system/
- [ ] Migrar aplicaciones a estructura apps/[feature]/: poem, minesweeper, mail, etc.
- [ ] Extraer lógica de escritorio de App.jsx a useDesktopState.js y Desktop.jsx
- [ ] Extraer lógica de ventanas de App.jsx a windowStateManager.js
- [ ] Refactorizar App.jsx para usar nuevos contextos y componentes, reducir a ~100 líneas
- [ ] Actualizar todos los imports en componentes migrados para usar nuevas rutas
- [ ] Probar todas las funcionalidades: apps, drag&drop, carpetas, localStorage, WebSocket