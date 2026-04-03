# CryBaby — Implementación Técnica

> **Versión documentada:** `0.0.1-alpha`
>
> Stack principal: **React 18 + Vite**. SPA sin router, sin framework de estilos externo. La estética Windows 95 se construye íntegramente con CSS propio.

---

## Estructura de carpetas

```
crybaby/
├── public/               # Archivos estáticos (audio, skins de Winamp)
├── src/
│   ├── App.jsx           # Componente raíz — contiene todo el estado global
│   ├── Context.js        # Definición del contexto de React
│   ├── main.jsx          # Entry point (ReactDOM.createRoot)
│   ├── App.css           # Estilos globales
│   ├── icon.json         # Configuración inicial de íconos del escritorio
│   ├── badword.js        # Lista de palabras filtradas en el chat
│   ├── components/       # Componentes UI principales
│   │   ├── function/     # Funciones auxiliares compartidas
│   ├── apps/
│   │   └── notepad/      # Aplicación Notepad
│   ├── mockData/
│   │   └── msnMessages.js # Poema que se reproduce en el chat MSN
│   ├── assets/           # Imágenes, íconos, GIFs, fuentes, audio
│   └── css/              # Archivos CSS por componente
├── openspec/             # Artefactos de especificación (workflow de desarrollo)
├── docs/                 # Documentación del proyecto
├── vite.config.js        # Configuración de Vite
└── package.json
```

---

## Estado global

### `src/Context.js`

```js
import { createContext } from 'react';
const UserContext = createContext();
export default UserContext;
```

El contexto es intencionalmente minimalista: solo define el objeto de contexto. **Todo el estado real vive en `App.jsx`**, que envuelve la aplicación en `<UserContext.Provider value={...}>` y pasa hacia abajo el estado y los handlers que cada componente necesita.

Los componentes acceden al contexto con:
```js
const { statePiece, handler } = useContext(UseContext);
```

### Estado en `App.jsx`

`App.jsx` declara todos los estados de la aplicación. Los principales grupos son:

| Grupo | Variables clave | Descripción |
|---|---|---|
| **Autenticación** | `login` | `true` muestra Login, `false` muestra el escritorio |
| **Ventanas** | `MailExpand`, `MybioExpand`, `WinampExpand`, etc. | Cada ventana tiene un objeto `{expand, show, hide, focusItem, x, y, zIndex}` |
| **Z-index** | `maxZindexRef` (ref) | Contador de z-index global, se incrementa al hacer foco en una ventana |
| **Escritorio** | `desktopIcon` | Array de íconos del escritorio, inicializado desde `icon.json`, persiste en `localStorage` |
| **Papelera** | `binRestoreArr` | Array de íconos eliminados, persiste en `localStorage` |
| **Personalización** | `localBg`, `localEffect`, `tileBG`, `themeDragBar`, `iconScreenSize`, `bgRotation` | Preferencias visuales, todas persisten en `localStorage` |
| **Chat MSN** | `chatData`, `chatValue`, `socket` (ref), `onlineUser`, `KeyChatSession` | Estado del chat en tiempo real |
| **Clippy** | `showClippy`, `clippyIndex`, `randomClippyPopup`, múltiples timeout refs | Control del asistente virtual |
| **Clima** | `weather`, `city`, `Cel` | Datos del widget de clima en el taskbar |
| **UI** | `isTouchDevice`, `rightClickPosition`, `startActive`, `time`, `loading` | Estado de interfaz general |

---

## Componentes principales

### `Login`
Pantalla de acceso inicial. Valida la contraseña `1234` y actualiza el estado `login` en el contexto para dar paso al escritorio. Aplica el tema de color guardado en `localStorage` al montar.

### `Dragdrop`
Grid del escritorio. Renderiza los íconos a partir del array `desktopIcon`. Usa `react-dnd` para gestionar el arrastre de íconos hacia carpetas. Maneja el evento de doble clic/tap para abrir ventanas y el clic derecho para el menú contextual.

### `Footer`
Barra de tareas inferior. Contiene:
- Botón **Start** con menú desplegable (acceso a aplicaciones, configuración, apagado)
- Botones de ventanas abiertas (minimizar/restaurar)
- Reloj en tiempo real
- Indicador de usuarios online
- Acceso rápido al calendario (`react-calendar`)
- Gestión de Clippy (scheduling de apariciones con timeouts)

### `MailFolder`
Borrador de email. Al abrirse, inicia un efecto typewriter: reproduce el poema carácter a carácter con velocidad variable, acompañado de un sonido de tecleo (`sonido tecleando.mp3`). Usa `@emailjs/browser` para permitir el envío real del mail.

### `MsnFolder`
Chat MSN. Reproduce automáticamente el poema de `src/mockData/msnMessages.js` al abrirse (con delays individuales por verso). Se conecta al servidor WebSocket para el chat en tiempo real. Filtra mensajes con `bad-words`.

### `MineSweeper`
Juego Buscaminas completo, implementado en React sin librerías externas de juego.

### `WinampPlayer` / `WebampPlayer`
Reproductor de música usando la librería `webamp`. Renderiza la interfaz visual de Winamp con skin personalizada y lista de canciones.

### `BgSetting`
Panel de personalización. Permite cambiar fondo de pantalla, efecto de pantalla, color del sistema y tamaño de íconos. Usa `react-color` para el selector de color. Todos los cambios se persisten en `localStorage`.

### `Notification`
Componente lazy-loaded (`React.lazy`). Muestra notificaciones tipo toast animadas con `framer-motion`.

### `TaskManager`
Simulación del Administrador de Tareas de Windows. Muestra las ventanas abiertas y permite cerrarlas.

### `Patch`
Muestra las notas de parche de la versión actual de CryBaby.

### `Shutdown` / `WindowsShutdown`
Diálogos y animación de apagado del sistema.

### `RightClickWindows`
Menú contextual que aparece al hacer clic derecho sobre el escritorio, íconos o la papelera. Renderiza opciones diferentes según el contexto (`currentRightClickFolder`).

### `Run`
Diálogo "Ejecutar" del menú de inicio. Permite ingresar un comando (simulado).

### `Tile`
Vista de mosaico alternativa para el escritorio.

### `BTC`
Widget que muestra el precio actual de Bitcoin usando la API de CoinGecko vía `axios`.

### `NewsApp`
Ticker de noticias. Consume datos de un backend externo vía `axios`.

### `SpinningCat`
Easter egg: gato girando en pantalla completa.

---

## Funciones auxiliares (`src/components/function/`)

### `AppFunctions.js`

| Función | Descripción |
|---|---|
| `imageMapping(name, type)` | Mapea un nombre de componente o ícono a su imagen correspondiente (`png`/`webp`). Switch con ~30 casos. |
| `StyleHide(index, tap, ObjectState)` | Devuelve el estilo CSS para el estado activo/inactivo de un botón en el taskbar, basado en `focusItem`. |
| `handleDoubleClickPhotoOpen(name, setCurrentPhoto)` | Abre el visor de fotos para una imagen numerada. |
| `handleDoubleClickiframe(name, setOpenProjectExpand, setProjectUrl)` | Abre proyectos externos en un iframe interno (Nft, Note, AiAgent, 3dObject, Fortune). |
| `handleDoubleClickEnterLink(name, handleshow)` | Abre proyectos externos en una nueva pestaña del browser. |
| `iconContainerSize(size)` | Devuelve dimensiones CSS del contenedor de ícono según nivel de tamaño (1–5). |
| `iconImgSize(size)` | Devuelve el ancho CSS de la imagen de ícono según nivel de tamaño (1–5). |
| `iconTextSize(size)` | Devuelve el tamaño de fuente CSS de la etiqueta de ícono según nivel de tamaño (1–5). |

Todas las funciones `*Mobile` son variantes para dispositivos táctiles que usan doble tap (delta < 300ms) en lugar de doble clic.

### `ClippyFunction.js`

Contiene los datos de contenido de Clippy:

- **`clippyPhrase.inspiration`**: Array de 21 fragmentos poéticos del poemario *Cry Baby*, cada uno con su texto (`phrase`) y un GIF de animación (`animation`). Son los versos que Clippy muestra al usuario.
- **`clippyPhrase.interruption`**: Mensaje que Clippy muestra cuando es invocado en un momento inoportuno.
- **`clippySuggest`**: Array de mensajes de sugerencia del sistema (no poéticos) que Clippy puede mostrar.

### `ReferenceOriginalF.js`

Contiene los handlers y lógica de referencia para las ventanas de carpetas del sistema de archivos (apertura, cierre, minimizado, maximizado, foco). Centraliza la lógica de gestión de estado de ventanas que se reutiliza entre componentes.

---

## Librerías principales

| Librería | Versión | Uso en CryBaby |
|---|---|---|
| `react-draggable` | ^4.4.6 | Arrastre libre de ventanas por el escritorio |
| `react-dnd` + `react-dnd-html5-backend` | ^16.0.1 | Drag & drop de íconos hacia carpetas (escritorio → papelera, etc.) |
| `framer-motion` | ^11.0.12 | Animaciones de apertura/cierre de ventanas, notificaciones, transiciones |
| `webamp` | ^1.5.0 | Reproductor de música con interfaz visual de Winamp |
| `react-calendar` | ^5.1.0 | Widget de calendario en el taskbar y aplicación de calendario |
| `react-color` | ^2.19.3 | Selector de color para personalización de tema del sistema |
| `@emailjs/browser` | ^4.3.3 | Envío de mails desde el componente MailFolder |
| `axios` | ^1.7.4 | Peticiones HTTP (noticias, clima, mensajes del servidor MSN) |
| `bad-words` | ^4.0.0 | Filtro de palabras inapropiadas en el chat MSN |
| `dayjs` | ^1.11.13 | Manejo de fechas y formato de hora |
| `recharts` | ^3.1.2 | Gráficos (utilizado en el panel de Bitcoin) |
| `react-icons` | ^5.0.1 | Íconos de UI (checkmarks, flechas, etc.) |
| `react-switch` | ^7.1.0 | Toggle switch para opciones de personalización |

---

## Entorno de build y deployment

- **Bundler:** [Vite](https://vitejs.dev/) (`^5.0.8`) con el plugin `@vitejs/plugin-react`.
- **Linting:** ESLint con plugins `eslint-plugin-react`, `eslint-plugin-react-hooks` y `eslint-plugin-react-refresh`.
- **Deployment:** GitHub Pages mediante el paquete `gh-pages`. El comando `npm run deploy` ejecuta primero `npm run build` (genera `dist/`) y luego publica en la rama `gh-pages` del repositorio.
- **URL de producción:** [https://dudesl.github.io/crybaby/](https://dudesl.github.io/crybaby/)
- El campo `"homepage"` en `package.json` está configurado para que Vite genere las rutas de assets correctamente para el subdirectorio de GitHub Pages.
