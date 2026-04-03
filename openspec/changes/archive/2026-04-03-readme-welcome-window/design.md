## Context

El proyecto tiene un componente `Notepad.jsx` (`src/apps/notepad/Notepad.jsx`) que ya soporta múltiples instancias via props (`state`, `setState`, `content`, `title`, `id`). Actualmente su área de contenido es un `<textarea>` editable. El patrón de ventanas en App.jsx sigue el esquema de estado `{expand, show, hide, focusItem, x, y, zIndex}` con el estado definido en App.jsx y expuesto via contexto. El login se controla con el estado booleano `login` en App.jsx.

## Goals / Non-Goals

**Goals:**
- Reutilizar `Notepad.jsx` sin duplicar lógica de ventana.
- Agregar soporte `readOnly` en Notepad con el mínimo cambio posible (un prop, un atributo en el textarea).
- Auto-abrir la ventana README al transicionar de login (`login: true → false`).
- El contenido del README vive en un archivo de datos separado (`readmeContent.js`), desacoplado del componente.

**Non-Goals:**
- Crear un nuevo componente de ventana desde cero.
- Agregar soporte para markdown renderizado (el texto es plano, estilo `.txt`).
- Persistir el estado de apertura/cierre en `localStorage`.
- Agregar un ícono de README al escritorio (la ventana se abre automáticamente, no requiere doble clic).

## Decisions

### Reutilizar Notepad en lugar de crear un nuevo componente

Notepad ya tiene toda la infraestructura: título, dragbar, botones de ventana, estado de maximizar/minimizar, z-index. Crear un componente nuevo sería duplicar código existente.

**Alternativa descartada:** copiar Patch.jsx como base. Patch no soporta props de estado externo y su lógica de contenido está hardcodeada; requeriría más modificaciones que Notepad.

### Prop `readOnly` en Notepad

Se agrega `readOnly = false` como prop opcional. Cuando es `true`, el `<textarea>` recibe el atributo `readOnly` y se estiliza para indicar visualmente que no es editable (cursor `default`, sin borde de edición activo).

### Contenido en `src/readmeContent.js`

El texto del README vive en un archivo JS de datos (como `patchNotes.js`), exportando un string. Esto permite actualizarlo fácilmente en el futuro sin tocar componentes. Se pasa al Notepad via el prop `content`.

### Auto-apertura via `useEffect` en App.jsx

Se agrega un `useEffect` que observa el estado `login`. Cuando `login` pasa de `true` a `false` (usuario autenticado), se setea `ReadmeExpand.show = true`. Esto sigue el mismo patrón ya comentado en App.jsx (hay un `useEffect` comentado para `Patch` que hacía exactamente esto).

### Posicionamiento inicial

La ventana aparece centrada en el escritorio con un leve offset hacia arriba-izquierda para no tapar el fondo completo. Usa las mismas propiedades `defaultPosition` que el resto de las ventanas.

## Risks / Trade-offs

- [UX] La ventana se abre en cada login → Mitigación: es el comportamiento esperado y deseado; si en el futuro se quiere controlar, se puede agregar un flag en `localStorage` (fuera del scope actual).
- [Notepad modificado] Agregar `readOnly` puede afectar la experiencia de la instancia editable de Notepad → Mitigación: el prop tiene default `false`, por lo que el comportamiento actual no cambia.
