# Especificación Técnica Unificada:

# Arquitectura Limpia para Emulación de

# Windows 95 en Web

## 1. Resumen Ejecutivo y Filosofía del Sistema

### 1.1 Propósito y Alcance del Documento

El presente documento constituye la especificación técnica definitiva para el desarrollo de un
sistema de emulación del sistema operativo Windows 95, ejecutado íntegramente en un
entorno de navegador web utilizando tecnologías modernas.

El objetivo central es trascender la implementación típica de "sitios portfolio" que imitan
sistemas operativos mediante código monolítico y acoplado. En su lugar, se propone una
arquitectura de ingeniería de software robusta basada en los principios de **Clean
Architecture** (Arquitectura Limpia). El sistema integrará aplicaciones de terceros de alta
fidelidad: **Webamp** para la reproducción de audio y **JSPaint** para la edición gráfica, además
de una implementación nativa y desconectada (offline/mock) de **MSN Messenger**. El diseño
visual y funcional toma como punto de referencia el análisis del repositorio dudesl/crybaby,
elevando su implementación técnica a estándares empresariales de mantenibilidad y
escalabilidad.

### 1.2 Análisis del Referente 'dudesl/crybaby' y Justificación de la

### Refactorización

El repositorio dudesl/crybaby representa un hito en la estética "web brutalist" y la nostalgia
digital.^1 Un análisis profundo de este tipo de proyectos revela patrones comunes en el
desarrollo de interfaces de escritorio en React:

1. **Gestión de Estado Acoplada:** El estado de las ventanas (minimizado, maximizado,
    posición) suele residir en el mismo componente que renderiza la ventana, o en un
    contexto global de React mezclado con lógica de UI.
2. **Falta de Capa de Dominio:** No existe una distinción clara entre "qué es un proceso" y
    "cómo se ve una ventana".
3. **Dificultad de Integración:** Incrustar aplicaciones complejas como Webamp suele
    hacerse mediante "hacks" de CSS y DOM directos que rompen el flujo de datos
    unidireccional de React.

Este reporte propone una desviación radical de esos patrones. Al adoptar Clean Architecture,
buscamos que el "Sistema Operativo" exista como una entidad lógica pura (TypeScript) capaz
de funcionar teóricamente sin una interfaz gráfica, siendo React simplemente un "detalle de


implementación" o una capa de presentación.^2 Esto facilita enormemente la tarea para un
agente de IA, ya que puede generar lógica de negocio (casos de uso) sin alucinar sobre
propiedades CSS, y viceversa.

### 1.3 Pila Tecnológica y Decisiones de Arquitectura

Para satisfacer los requerimientos de modernidad, tipado estricto y fidelidad visual, se
establece el siguiente stack tecnológico mandatorio:

```
Componente Tecnología Seleccionada Justificación Técnica
```
```
Core Framework React 18+ Concurrencia y Hooks para
la gestión eficiente del
DOM virtual.
```
```
Lenguaje TypeScript (Strict Mode) Esencial para definir
contratos de interfaz claros
que los agentes de IA
puedan seguir sin
ambigüedad.
```
```
Gestión de Estado Redux Toolkit (RTK) Implementa la capa de
"Interface Adapters". RTK
es preferible a Context API
por su capacidad de
middleware y depuración
(Time Travel).^4
```
```
Estilos Styled-Components Encapsulamiento de CSS,
vital para manejar temas
dinámicos y evitar
colisiones con Webamp o
JSPaint.^6
```
```
Librería UI React95 + Custom Provee los primitivos
visuales (botones, inputs)
fieles a Windows 95.^7
```
```
File System BrowserFS / ZenFS Abstracción de sistema de
archivos sobre IndexedDB,
permitiendo persistencia
```

```
real.^9
```
```
Bundler Vite Velocidad de desarrollo y
compilación optimizada.
```
## 2. Fundamentos de Arquitectura Limpia y Límites del

## Sistema

La premisa fundamental de este diseño es la **Regla de Dependencia** : las dependencias de
código fuente solo pueden apuntar hacia adentro. Los círculos internos no deben saber nada
sobre los círculos externos.

### 2.1 Definición de Capas Concéntricas

#### 2.1.1 Capa de Entidades (Dominio)

En el centro de nuestra arquitectura se encuentran las Entidades. En el contexto de un
emulador de SO, estas no son componentes visuales, sino las reglas de negocio
empresariales críticas.

```
● Responsabilidad: Definir qué es un Proceso, una Ventana, un Archivo y un Usuario.
● Independencia: Estas definiciones (interfaces TypeScript) no deben importar nada de
React, Redux o el navegador.^10
● Ejemplo: La entidad IWindow define que una ventana tiene coordenadas x e y, pero no
sabe que estas se traducirán a transform: translate(x, y) en CSS.
```
#### 2.1.2 Capa de Aplicación (Casos de Uso)

Esta capa contiene la lógica de negocio específica de la aplicación. Orquesta el flujo de datos
hacia y desde las entidades.

```
● Responsabilidad: Manejar la lógica del "Kernel".
○ WindowManager: Calcular qué ventana debe estar encima (Z-Index calculation).
○ ProcessScheduler: Iniciar y terminar aplicaciones.
○ FileManager: Leer y escribir datos virtuales.
● Interacción: Recibe comandos de la capa externa (UI) y manipula las Entidades.
```
#### 2.1.3 Capa de Adaptadores de Interfaz

Su propósito es convertir los datos del formato más conveniente para los casos de uso y las
entidades, al formato más conveniente para algún agente externo (la Web/React).

```
● Implementación: Aquí reside Redux Toolkit. Los "Slices" de Redux actúan como
controladores que reciben acciones de la UI y ejecutan lógica de dominio.^4
```

```
● Middlewares: Aquí se gestionan los efectos secundarios, como guardar el sistema de
archivos en IndexedDB o reproducir un sonido de error.^13
```
#### 2.1.4 Capa de Frameworks y Drivers (Infraestructura)

La capa más externa. Aquí es donde "muere" el detalle.

```
● Componentes React: Taskbar, Desktop, WindowFrame.
● Integraciones: El contenedor de Webamp y el iframe de JSPaint.
● Browser APIs: localStorage, AudioContext.
```
### 2.2 Estrategia de Instrucción al Agente

Para que un agente de IA construya esto eficazmente, las instrucciones deben ser modulares.
No se debe solicitar "Construye el emulador". Se debe solicitar:

1. "Define las interfaces de Dominio en src/core/entities".
2. "Implementa la lógica pura de gestión de ventanas en src/core/use-cases".
3. "Crea los adaptadores de Redux que implementen esos casos de uso".
4. "Construye los componentes visuales que consuman el estado de Redux".

## 3. Especificación del Modelo de Dominio (Entidades)

Esta sección detalla las estructuras de datos inmutables que el agente debe implementar.
Estas interfaces son la "verdad única" del sistema.

### 3.1 La Entidad Proceso (IProcess)

El sistema operativo gira en torno a procesos. Incluso el "Escritorio" puede considerarse un
proceso especial (Explorer.exe).

```
TypeScript
```
/**
* Representa una instancia de ejecución de un programa.
* Ubicación: src/core/entities/Process.ts
*/
export type ProcessStatus = 'BOOTING' | 'RUNNING' | 'SUSPENDED' | 'NOT_RESPONDING' |
'TERMINATED';

export interface IProcess {
pid: string; // Identificador único (UUID)


programId: string; // ID del programa (ej: 'winamp', 'jspaint', 'notepad')
title: string; // Título visible en el administrador de tareas
icon: string; // Ruta al activo del icono
status: ProcessStatus;
parentId?: string; // PID del proceso que lo generó (null para procesos raíz)
startTime: number; // Timestamp de inicio
metadata?: Record<string, any>; // Datos arbitrarios del proceso
}

**Análisis de Implicaciones:** La separación entre programId (la definición estática de la app) y
pid (la instancia dinámica) permite abrir múltiples instancias de Notepad, por ejemplo. El
parentId es crucial para que, si el explorador de archivos crashea o se reinicia, se pueda
gestionar la jerarquía de procesos hijos.

### 3.2 La Entidad Ventana (IWindow)

Es vital entender que una Ventana no es lo mismo que un Proceso. Un proceso (como
Winamp) puede tener múltiples ventanas (Main, Playlist, Equalizer), o ninguna (servicios en
segundo plano).

```
TypeScript
```
/**
* Representa un contenedor visual en el escritorio.
* Ubicación: src/core/entities/Window.ts
*/
export type WindowState = 'NORMAL' | 'MAXIMIZED' | 'MINIMIZED' | 'CLOSED';

export interface IWindow {
id: string; // UUID, distinto del PID
processId: string; // Foreign Key hacia IProcess

// Propiedades de Presentación (Agnósticas al Framework)
title: string;
icon?: string;

// Geometría y Posicionamiento
x: number;
y: number;
width: number;
height: number;


zIndex: number; // Calculado dinámicamente por el WindowManager

// Estado
state: WindowState;
isFocused: boolean;
isResizable: boolean;
hasTitleBar: boolean; // Winamp podría no tener barra de título nativa del OS

// Referencia al Contenido (El "View")
componentName: string; // String mapeable a un componente React (ej: 'NotepadApp')
componentProps: Record<string, any>; // Props iniciales
}

**Insight de Arquitectura:** Al almacenar componentName como string en lugar del
componente React en sí, mantenemos el estado serializable. Esto permite guardar el estado
completo del escritorio en localStorage y restaurarlo tal cual tras una recarga de página
(persistencia de sesión), algo que crybaby no logra completamente.

### 3.3 La Entidad Sistema de Archivos (IFileNode)

Abstraemos el sistema de archivos para soportar tanto archivos virtuales (en memoria) como
persistentes (IndexedDB).

```
TypeScript
```
/**
* Nodo del árbol del sistema de archivos Virtual.
* Ubicación: src/core/entities/FileSystem.ts
*/
export type FileType = 'FILE' | 'DIRECTORY' | 'SYMLINK';

export interface IFileNode {
id: string; // UUID
parentId: string | null; // null para la raíz (Root)
name: string;
type: FileType;

// Metadatos estilo Unix/DOS
attributes: {
isHidden: boolean;
isReadOnly: boolean;


isSystem: boolean;
};
stats: {
createdAt: number;
modifiedAt: number;
size: number;
};

// Contenido (Cargado bajo demanda para archivos)
contentRef?: string; // Puntero o ruta en IndexedDB/BrowserFS
mimeType?: string;
}

## 4. Capa de Aplicación: El "Kernel" del Emulador

Esta sección define los **Casos de Uso**. El agente debe implementar esta lógica sin pensar en
React.

### 4.1 El Gestor de Ventanas (Window Manager)

El desafío técnico más grande en una UI de escritorio web es la gestión del z-index. Si se
maneja de forma ingenua (incrementando un contador global infinitamente), eventualmente
se desborda o se pierde la coherencia.^14

**Algoritmo de Enfoque de Ventana (Focus Window Use Case):**

1. **Entrada:** windowId seleccionado por el usuario.
2. **Obtención de Estado:** Recuperar la lista actual de ventanas y el array de orden de
    apilamiento (stackingOrder).
3. **Lógica de Reordenamiento:**
    ○ Si la ventana ya está en el tope (stackingOrder[length-1]), no hacer nada.
    ○ Si no, extraer el windowId de su posición actual en el array.
    ○ Insertarlo al final del array.
4. **Cálculo de Z-Index:**
    ○ Recorrer el stackingOrder. Asignar BASE_Z_INDEX + index a cada ventana.
    ○ Esto asegura que los valores de z-index se mantengan acotados y predecibles (ej:
       100, 101, 102...).
5. **Gestión de Foco:**
    ○ Marcar isFocused = true para la ventana seleccionada.
    ○ Marcar isFocused = false para todas las demás.
6. **Efectos Colaterales:** Si la ventana estaba minimizada, cambiar estado a NORMAL.


### 4.2 El Programador de Procesos (Process Scheduler)

Este caso de uso maneja el ciclo de vida de las aplicaciones.

**Algoritmo de Lanzamiento de Aplicación (Launch App Use Case):**

1. **Entrada:** programId (ej: 'webamp'), args (ej: archivo mp3 a abrir).
2. **Verificación:** ¿Permite el programa múltiples instancias? (Winamp usualmente sí, Panel
    de Control no). Si no permite y ya existe, enfocar la existente.
3. **Creación de Proceso:** Instanciar IProcess con nuevo UUID.
4. **Resolución de Configuración:** Buscar en un registro de configuración las dimensiones
    por defecto y el icono del programa.
5. **Posicionamiento Inteligente:**
    ○ Obtener posición de la última ventana activa.
    ○ Aplicar un desplazamiento (offset) de +20px, +20px para crear el efecto de cascada
       clásico de Windows.
6. **Creación de Ventana:** Instanciar IWindow vinculada al processId.
7. **Despacho:** Emitir eventos de creación de proceso y ventana atómicamente.

### 4.3 Sistema de Archivos Virtual (VFS)

Se utilizará una arquitectura híbrida. Para la persistencia real, utilizaremos **ZenFS** (el sucesor
moderno y tipado de BrowserFS) configurado con un backend de **IndexedDB**.^9

Estructura de Directorios Inicial (Bootstrapping):
Al iniciar por primera vez, el sistema debe "hidratar" el disco virtual con una estructura JSON
predefinida:
● C:\Windows\ (Archivos del sistema, fuentes, iconos)
● C:\My Documents\ (Carpeta de usuario)
● C:\Desktop\ (Mapeada visualmente al componente Desktop)
● C:\Program Files\Webamp\
● C:\Program Files\JSPaint\

El agente debe implementar un servicio FileSystemService que envuelva las llamadas
asíncronas de ZenFS y exponga una API simplificada basada en Promesas para la capa de UI.

## 5. Capa de Adaptadores de Interfaz: Gestión de

## Estado con Redux

La complejidad del estado global de un SO hace que Context API sea insuficiente debido a los
re-renders innecesarios. **Redux Toolkit (RTK)** es la elección mandatoria.^4


### 5.1 Estructura del Store (State Shape)

El estado debe estar normalizado para facilitar actualizaciones puntuales.^18

```
TypeScript
```
/**
* Ubicación: src/adapters/redux/store.ts
*/
interface RootState {
os: {
status: 'BOOTING' | 'READY' | 'SHUTTING_DOWN';
filesystem: {
currentPath: string;
selectedFiles: string; // IDs
clipboard: { mode: 'COPY' | 'CUT', fileIds: string } | null;
};
desktop: {
wallpaper: string;
iconLayout: 'AUTO' | 'GRID' | 'FREE';
icons: string; // IDs de archivos en C:\Desktop
};
};
windowManager: {
windowsById: Record<string, IWindow>; // Diccionario normalizado
stackingOrder: string; // IDs ordenados por Z
activeWindowId: string | null;
};
processManager: {
processesById: Record<string, IProcess>;
};
programs: {
// Estados específicos de aplicaciones
msn: MsnState; // Definido más adelante
notepad: NotepadState;
};
}

### 5.2 Slices y Reducers


El agente debe generar los siguientes Slices:

1. **windowsSlice:** Maneja openWindow, closeWindow, minimizeWindow, restoreWindow,
    focusWindow.
       ○ _Nota Crítica:_ El reducer de focusWindow debe implementar la lógica de
          reordenamiento de array descrita en 4.1.
2. **processesSlice:** Maneja spawnProcess, killProcess.
    ○ _Integridad Referencial:_ Al ejecutar killProcess, el reducer debe buscar todas las
       ventanas asociadas a ese PID y despachar acciones para eliminarlas del
       windowsSlice. Esto se maneja mejor mediante un **Thunk** o un **Middleware**
       personalizado processMiddleware que intercepte la muerte del proceso y limpie los
       recursos.^13

### 5.3 Middleware de Efectos

Para operaciones asíncronas (como leer de IndexedDB o esperar una respuesta del bot de
MSN), se utilizarán **Thunks** de Redux Toolkit. No es necesario redux-saga para esta escala, ya
que añadiría complejidad innecesaria al agente.^19

## 6. Estrategia de Integración: Winamp (Webamp)

La integración de **Webamp** presenta desafíos únicos porque es una librería que manipula el
DOM directamente y tiene su propio gestor de ventanas interno, lo que entra en conflicto con
nuestro WindowManager.^20

### 6.1 El Problema del Contenedor

Webamp intenta montarse en un nodo DOM (#app o similar) y posicionarse absolutamente. Si
permitimos que Webamp gestione sus ventanas libremente, perderemos el control del Z-Index
respecto a otras ventanas nativas de nuestro SO (como el Menú Inicio).

### 6.2 Solución de Arquitectura: "The Hosted Container Pattern"

El agente debe implementar un componente WinampAdapter que actúe como puente.

1. Inicialización Controlada:
    Usar useRef para crear un div contenedor. Instanciar Webamp dentro de un useEffect
    con la opción zIndex gestionada manualmente si es posible, o forzando estilos CSS en el
    contenedor.
    TypeScript
    // src/infrastructure/ui/apps/WinampAdapter.tsx
    const WinampAdapter = ({ windowId, onClose }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const webampRef = useRef<Webamp | null>(null);


```
useEffect(() => {
if (!webampRef.current && containerRef.current) {
const webamp = new Webamp({
initialTracks: INITIAL_TRACKS,
// Importante: Configurar opciones para deshabilitar características intrusivas si la API lo
permite
});
```
```
webamp.renderWhenReady(containerRef.current).then(() => {
// Sincronización inicial de posición
});
```
```
// Hack de Intercepción de Cierre
webamp.onClose(() => {
onClose(); // Llama a la acción de Redux para cerrar la ventana del OS
});
```
```
webampRef.current = webamp;
}
```
```
return () => {
webampRef.current?.dispose();
};
},);
```
```
return <div id="winamp-container" ref={containerRef} style={{ position: 'relative', height: ' 100 %'
}} />;
};
```
2. Integración con el Sistema de Archivos:
    Cuando el usuario hace doble clic en un archivo .mp3 en el explorador de archivos:
       ○ El FileManager emite una acción OPEN_FILE con el path.
       ○ Un middleware detecta que es mp3 y que Winamp está abierto (o lo abre).
       ○ El middleware lee el archivo de ZenFS/IndexedDB como un Blob o ObjectURL.
       ○ El middleware despacha una acción específica WINAMP_ADD_TRACK.
       ○ El componente WinampAdapter escucha cambios en esa parte del estado (o expone
          una ref imperativa) y llama a webamp.appendTracks([{ url: blobUrl }]).
3. Persistencia del Contexto de Audio:
    Es vital que WinampAdapter no se desmonte cuando la ventana se minimiza.
       ○ _Solución:_ El WindowFrame debe usar style={{ display: 'none' }} en lugar de
          renderizado condicional {isOpen && <Component>} cuando el estado es MINIMIZED.


```
Esto mantiene el nodo DOM vivo y el audio reproduciéndose.
```
## 7. Estrategia de Integración: Paint (JSPaint)

**JSPaint** es una aplicación web completa, no una librería modular. Su integración debe
hacerse vía iframe para aislar sus estilos CSS (que podrían romper nuestro escritorio) y sus
scripts globales.^22

### 7.1 Puente de Comunicación (PostMessage Bridge)

No podemos acceder directamente al DOM del iframe si no estamos en el mismo origen, pero
asumiendo que servimos todo desde el mismo dominio, el acceso es posible pero arriesgado.
La forma limpia es usar postMessage.

**Protocolo de Comunicación Definido:**

```
Tipo de Mensaje Dirección Payload Descripción
```
```
JSPAINT_READY Iframe -> Host {} Indica que JSPaint
ha cargado y
systemHooks están
listos.
```
##### FILE_SAVE_REQUES

##### T

```
Iframe -> Host { fileName, blob } El usuario hizo clic
en Guardar en
JSPaint.
```
##### FILE_OPEN_REQUE

##### ST

```
Iframe -> Host {} El usuario hizo clic
en Abrir. Host debe
mostrar diálogo
nativo.
```
```
LOAD_IMAGE_DATA Host -> Iframe { blob } Host envía una
imagen para que
JSPaint la
renderice.
```
### 7.2 Intercepción de SystemHooks

El agente debe inyectar un script en el iframe una vez cargado (o modificar el código fuente


de JSPaint si se hace un fork, pero preferimos inyección para mantenernos agnósticos).

JSPaint expone systemHooks en el objeto global.^22

```
JavaScript
```
// Código a inyectar en el iframe de JSPaint
window.jspaint.systemHooks = {
showSaveFileDialog: async ({ formats, defaultFileName, getBlob }) => {
const blob = await getBlob();
// Enviar al sistema operativo principal
window.parent.postMessage({
type: 'FILE_SAVE_REQUEST',
payload: { fileName: defaultFileName, blob: blob }
}, '*');
},
showOpenFileDialog: async () => {
window.parent.postMessage({ type: 'FILE_OPEN_REQUEST' }, '*');
}
};

### 7.3 Flujo de Guardado (Save Flow)

1. Usuario dibuja en JSPaint y hace clic en "File > Save".
2. Hook interceptado envía Blob al Host.
3. Host (React) recibe el mensaje y abre su propio componente modal SaveFileDialog (estilo
    Windows 95).
4. Usuario selecciona ruta en el VFS (ej: C:\My Documents\art.png).
5. Host escribe el Blob en ZenFS (IndexedDB).
6. Host notifica éxito a JSPaint (opcional, para limpiar estado "dirty").

## 8. Estrategia de Implementación: MSN Messenger

## (Mock/Offline)

Esta sección aborda el requisito de implementar MSN sin WebSockets, simulando una
experiencia auténtica de 1999.^23

### 8.1 Arquitectura del "MockNet"


En lugar de una capa de red real, crearemos un **Simulador de Eventos Probabilístico**.

**Entidad de Estado de MSN (MsnState):**

```
TypeScript
```
interface MsnContact {
id: string;
email: string;
screenName: string;
status: 'ONLINE' | 'OFFLINE' | 'BUSY' | 'AWAY';
avatar: string; // Ruta a activo
statusMessage?: string;
}

interface MsnConversation {
contactId: string;
messages: Array<{
id: string;
senderId: string; // 'me' o contactId
text: string;
timestamp: number;
fontStyles?: any; // Color, negrita
}>;
isTyping: boolean; // Para mostrar "User is typing..."
}

interface MsnState {
currentUser: MsnContact;
contacts: MsnContact;
conversations: Record<string, MsnConversation>;
isLoggedIn: boolean;
isConnecting: boolean;
}

### 8.2 Definición del Protocolo Simulado (JSON Schema)

Para que la simulación sea robusta, definimos un esquema JSON estático que el agente
puede usar para poblar los "bots".^25


##### JSON

##### {

"bots": },
{ "pattern": "music", "responses": }
],
"defaultResponses":
}
]
}

### 8.3 Lógica del Chatbot (El efecto "Eliza")

El agente debe implementar un middleware de Redux msnMiddleware.

**Lógica del Middleware:**

1. Intercepta la acción MSN_SEND_MESSAGE.
2. Añade el mensaje del usuario al store inmediatamente.
3. Evalúa si el receptor es un bot.
4. Si es bot:
    ○ Inicia un setTimeout aleatorio (1.5s - 3s).
    ○ Despacha MSN_SET_TYPING (true).
    ○ Espera otro setTimeout (1s).
    ○ Selecciona respuesta basada en regex simple sobre el texto del usuario.
    ○ Despacha MSN_RECEIVE_MESSAGE y reproduce sonido newmsg.wav.
    ○ Despacha MSN_SET_TYPING (false).

### 8.4 Eventos de Presencia Simulados

Para dar vida al entorno, el middleware debe disparar eventos aleatorios periódicos:

```
● Un contacto se conecta (online.wav + notificación "toast").
● Un contacto cambia su estado a "Ausente".
● Esto se logra con un setInterval en el componente raíz del servicio MSN que despacha
acciones aleatorias.
```
## 9. Implementación de UI con React

### 9.1 Sistema de Componentes


Utilizaremos react95 como base, pero necesitaremos extenderlo para funcionalidades de
shell.^7

**Jerarquía de Componentes Visuales:**

App
│
├── GlobalStyles (Reset, Font: MS Sans Serif)
├── ThemeProvider (Teal / Classic Blue)
│
├── Desktop (Layout Grid CSS)
│ ├── DesktopIcon (Draggable, DoubleClick handlers)
│ │
│ ├── WindowManager (Renderiza lista de ventanas)
│ │ └── WindowFrame (HOC para todas las apps)
│ │ ├── TitleBar (Drag handle, Controls)
│ │ ├── MenuBar (File, Edit...)
│ │ └── Content (Children: Winamp, Notepad, etc.)
│ │
│ └── Taskbar (Fixed Bottom)
│ ├── StartButton
│ ├── StartMenu (Recursive List component)
│ ├── TaskbarItems (Botones de ventanas activas)
│ └── Tray (Clock, Volume)

### 9.2 El Menú Inicio Recursivo

El agente debe implementar un componente StartMenu capaz de renderizar estructuras
anidadas (JSON).

```
● Datos: Un objeto JSON que define la jerarquía (Programs, Documents, Settings).
● Comportamiento: Hover abre submenús. Click fuera cierra todo. Z-Index debe ser
siempre el más alto del sistema (ej: 9999).
```
### 9.3 Estilos Globales y Fuentes

Es imperativo cargar las fuentes pixeladas correctas (ms_sans_serif.woff2) y deshabilitar el
antialiasing (font-smoothing: none) para mantener la fidelidad visual. El agente debe
configurar createGlobalStyle de styled-components para aplicar esto al body y a todos los
elementos de formulario.


## 10. Operacionalización: Instrucciones para el Agente

Para construir este sistema utilizando un agente de IA (Cursor/Antigravity), se recomienda
seguir esta secuencia de prompts, diseñados para minimizar la pérdida de contexto.

### Fase 1: Andamiaje y Dominio (Prompt Inicial)

```
"Actúa como un Arquitecto de Software Experto. Inicializa un proyecto React +
TypeScript con Vite. Configura Redux Toolkit. Define las interfaces de Dominio en
src/core/entities para Process, Window y FileNode según la especificación de
Clean Architecture. No crees componentes UI aún, solo los tipos y la
configuración del store base."
```
### Fase 2: El Kernel (Window Manager)

```
"Implementa el windowsSlice de Redux. Necesito lógica para abrir, cerrar,
minimizar y enfocar ventanas. La lógica de enfoque es crítica: debe mover el ID de
la ventana al final del array stackingOrder y recalcular los z-indexes. Crea también
un hook useWindowManager que exponga estas acciones."
```
### Fase 3: Infraestructura UI Base

```
"Instala react95 y styled-components. Crea un componente WindowFrame que
acepte title, icon y children. Debe usar react-draggable para moverse. Conecta
los eventos de clic en el encabezado con la acción focusWindow de Redux.
Asegúrate de que el arrastre se deshabilite si la ventana está maximizada."
```
### Fase 4: Integración de Apps (Winamp/Paint)

```
"Crea los adaptadores para Webamp y JSPaint. Para Webamp, usa un contenedor
div y un useEffect para instanciarlo. Para JSPaint, usa un iframe y configura el
listener de postMessage para interceptar el guardado de archivos. Conecta estos
eventos con el slice de sistema de archivos."
```
### Fase 5: MSN Mock

```
"Implementa el módulo de MSN. Define el JSON schema para los bots y crea un
middleware de Redux que intercepte mensajes enviados, simule un retardo de red
de 2 segundos, y genere una respuesta automática basada en el texto del
usuario."
```