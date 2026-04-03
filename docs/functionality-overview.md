# CryBaby — Funcionalidades de la Experiencia

> **Versión documentada:** `0.0.1-alpha`
>
> CryBaby es una obra de tecnopoesía que emula un sistema operativo Windows 95. Los poemas del poemario inédito *Cry Baby* de Marlene Ayala habitan el entorno como si fueran archivos, aplicaciones y mensajes. Este documento describe las funcionalidades de la experiencia desde la perspectiva del usuario y del contenido poético.

---

## Login

Al ingresar a la aplicación, el usuario se encuentra con una pantalla de acceso que simula el inicio de sesión de una computadora personal de los años 90.

- El usuario preestablecido es `núúbéésíítáá.ééstréélladáá@hotmail.com` y la contraseña es `1234`.
- La pantalla incluye un sprite de Mario Bros animado que crece levemente cada vez que el usuario hace clic en él — un gesto lúdico antes de entrar al sistema.
- El tema de color del login se sincroniza con la personalización previa del usuario (guardada en `localStorage`).
- Al ingresar correctamente, el sistema "arranca" y da paso al escritorio.

**Rol poético:** el nombre de usuario simula una dirección de Hotmail de los 2000, evocando las identidades digitales de esa época, contexto temporal del poemario.

---

## Desktop (Escritorio)

El escritorio es el entorno central de la experiencia. Presenta íconos que representan carpetas, aplicaciones y archivos.

- Los íconos son arrastrables y reposicionables libremente sobre el escritorio.
- Al hacer doble clic (o doble tap en móvil) sobre un ícono se abre la ventana correspondiente.
- Las ventanas son draggables y se apilan con z-index dinámico: la ventana en foco siempre queda al frente.
- El clic derecho sobre el fondo del escritorio abre un menú contextual con opciones de personalización.
- El clic derecho sobre un ícono abre un menú contextual con acciones específicas (abrir, eliminar, restaurar).

**Rol poético:** el escritorio es el espacio de trabajo de quien habita el sistema. La convivencia de los poemas como archivos dentro de este entorno los convierte en documentos de una vida digital.

---

## Drag & Drop

La interacción de arrastrar y soltar es central en la experiencia.

- Los íconos del escritorio pueden arrastrarse hacia carpetas (por ejemplo, a la Papelera de Reciclaje).
- Las ventanas abiertas pueden moverse por la pantalla libremente.
- Implementado con `react-dnd` (íconos del escritorio) y `react-draggable` (ventanas y componentes individuales).
- Las posiciones de los íconos no persisten entre sesiones (se reinician al recargar).

---

## Personalización

El sistema permite al usuario personalizar el entorno visual, emulando las opciones de configuración de Windows 95.

- **Fondo de pantalla:** se puede cambiar entre múltiples imágenes predefinidas. La selección se guarda en `localStorage` y persiste entre sesiones.
- **Efecto de pantalla:** filtros visuales aplicables sobre todo el entorno (e.g., efecto glitch, ruido).
- **Color del sistema:** color de la barra de título de las ventanas y del fondo del login, personalizable con un selector de color.
- **Tamaño de íconos:** 5 niveles de tamaño disponibles (de `85x90px` a `65x70px`), guardado en `localStorage`.
- **Fondo rotativo:** opción para activar un fondo que rota automáticamente.
- Todas las preferencias se persisten en `localStorage`.

---

## MSN Messenger

La ventana de MSN simula el cliente de mensajería instantánea MSN Messenger, icónico de los años 2000.

- Al abrirse, reproduce automáticamente un **poema** del poemario *Cry Baby* como si fuera una conversación entrante: los versos aparecen mensaje a mensaje, con delays variables que simulan el tipeo real de otra persona.
- El usuario tiene un nombre configurable (guardado en `localStorage`).
- La ventana incluye un **chat en vivo** mediante WebSocket: si hay otros usuarios conectados, los mensajes son reales.
- Si el servidor está caído o no hay usuarios online, un **bot** puede responder automáticamente.
- Incluye notificaciones visuales y sonoras al recibir nuevos mensajes.
- Un contador muestra la cantidad de usuarios en línea en ese momento.

**Rol poético:** el poema no se lee, se recibe. Irrumpe como un mensaje no esperado, con la temporalidad y el suspenso del chat en tiempo real. El emisor es `núúbéésíítáá.ééstréélladáá@hotmail.com`.

---

## Aplicaciones

### Paint

Aplicación de dibujo que emula MS Paint. Permite al usuario crear y editar imágenes dentro del entorno.

### Buscaminas (MineSweeper)

Implementación del clásico juego Buscaminas de Windows. Operativo y jugable dentro de la experiencia.

### Reproductor de Música (Winamp)

Reproductor de audio que emula el mítico Winamp, implementado con la librería `webamp`. Permite reproducir canciones con la interfaz visual característica del reproductor original. Las canciones disponibles son parte de la curaduría artística de la obra.

### Notepad

Editor de texto simple que emula el Bloc de notas de Windows. Permite al usuario escribir libremente dentro del sistema.

### Calendario

Calendario interactivo implementado con `react-calendar`. Muestra el mes actual y permite navegar entre fechas.

---

## Clippy

Clippy es el asistente virtual de la experiencia, basado en el famoso asistente de Microsoft Office.

- Aparece de forma espontánea y a intervalos aleatorios mientras el usuario navega el sistema.
- Muestra un **fragmento poético** del poemario *Cry Baby* en cada aparición. Hay 21 frases disponibles, rotadas en orden.
- Cada frase va acompañada de una animación GIF diferente del personaje.
- Clippy también puede aparecer en respuesta a acciones específicas del usuario (enviar un mail, cambiar el username, reproducir una canción).
- Si el usuario interactúa con Clippy en un "mal momento", responde con una frase de interrupción: *"Turrito mío, no se preguntan cosas importantes en medio de una fiesta."*

**Rol poético:** Clippy es el mediador entre el sistema y el poema. Su aparición es inesperada e inevitable, como la irrupción del sentimiento en medio de la rutina.

---

## Sistema de Archivos

El sistema de archivos emula la estructura de carpetas de Windows 95.

- **Mi PC (MyComputer):** carpeta raíz desde donde se accede al resto del sistema.
- **Carpetas:** Resume, Project, About (MyBio), Pictures, Utility. Cada una contiene subcarpetas o archivos.
- **Papelera de Reciclaje (RecycleBin):** los íconos pueden arrastrarse hasta ella para "eliminarlos". Los elementos eliminados pueden restaurarse desde el menú contextual de la papelera.
- **Gestión de ventanas:** las ventanas se pueden minimizar (ocultar al taskbar), maximizar (pantalla completa) y cerrar.
- **Taskbar (Footer):** barra inferior que muestra el botón de inicio, las ventanas abiertas y el reloj en tiempo real. Permite cambiar el foco entre ventanas abiertas.
- **Menú de inicio:** botón "Start" que despliega el menú principal con acceso a aplicaciones, configuración y apagado.
- **Apagado (Shutdown):** animación de apagado del sistema con diálogo de confirmación.

---

## Presencia de Poemas

Los poemas del poemario *Cry Baby* de Marlene Ayala habitan el sistema a través de múltiples canales simultáneos:

### Borrador de Email (`MailFolder`)
Al abrir la aplicación de correo, el usuario encuentra un borrador en proceso de escritura. El poema se revela carácter a carácter, con una velocidad variable que simula el tipeo humano, acompañado del sonido de teclas. El texto comienza: *"todavía recuerdo tus mails / esos que leía a escondidas de mis viejos..."*.

### MSN Messenger
Al abrir el chat de MSN, el sistema reproduce automáticamente un poema completo como si fueran mensajes entrantes de `núúbéésíítáá.ééstréélladáá@hotmail.com`. Los versos llegan uno a uno, con delays que emulan el tiempo real de escritura.

### Clippy
El asistente muestra 21 fragmentos poéticos distintos de forma aleatoria. Algunos ejemplos:
- *"Un cuerpo es una prisión hermosa donde no siempre queremos estar."*
- *"La única luz que me ilumina es la de la ventana de tu chat."*
- *"El fin del mundo suena igual que el silencio de tu visto a las 23 y 45."*

### Papelera de Reciclaje (`RecycleBin`)
Poemas descartados habitan dentro de la papelera, representando aquellos textos que "no deberían estar ahí" pero persisten, a la espera de ser restaurados o borrados definitivamente.

### Escritorio
Un poema permanece visible directamente sobre el fondo del escritorio, conviviendo con los íconos del sistema como si fuera un archivo más del entorno de trabajo.
