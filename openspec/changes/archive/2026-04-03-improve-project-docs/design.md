## Context

CryBaby es una obra de tecnopoesía implementada como SPA con React + Vite. El proyecto tiene un `README.md` que describe el concepto artístico y funcionalidades a alto nivel, pero carece de documentación técnica que cubra la arquitectura del código, el sistema de estado global, la organización de componentes y las decisiones de implementación. La documentación a generar vivirá en una carpeta `docs/` en la raíz del repositorio.

## Goals / Non-Goals

**Goals:**
- Definir qué documentos se crearán y dónde vivirán en el repositorio.
- Establecer el formato y nivel de detalle de cada documento.
- Documentar la arquitectura existente sin introducir cambios al código.

**Non-Goals:**
- Refactorizar o modificar el código fuente.
- Generar documentación de API (no hay API pública documentable).
- Automatizar la generación de docs con herramientas externas (JSDoc, Storybook, etc.).

## Decisions

### Estructura de archivos

Se crea la carpeta `docs/` en la raíz del proyecto con dos archivos:

```
docs/
  functionality-overview.md   # Descripción de funcionalidades para el usuario/lector
  technical-implementation.md # Arquitectura técnica para desarrolladores
```

**Alternativa descartada**: agregar todo al `README.md`. Se descarta porque el README ya cumple su rol (presentación artística del proyecto) y mezclarlo con detalles técnicos lo haría demasiado extenso y cambiaría su tono.

### Formato de documentación

Se usa Markdown plano, sin herramientas generadoras de sitios de documentación (Docusaurus, VitePress, etc.).

**Razón**: El proyecto es una obra artística de alcance acotado. La fricción de mantener un sistema de docs adicional supera el beneficio. Markdown en el repositorio es suficiente y accesible desde GitHub.

### Nivel de detalle

- `functionality-overview.md`: orientado a quien quiere entender la experiencia sin leer el código. Describe cada funcionalidad, cómo se activa y cuál es su rol en la obra.
- `technical-implementation.md`: orientado al desarrollador. Describe la estructura de componentes, el contexto global (`Context.js`), las librerías principales y sus usos, y la organización de carpetas.

## Risks / Trade-offs

- [Desactualización] La documentación puede quedar desactualizada si el código evoluciona → Mitigación: incluir en cada documento una nota indicando la versión del proyecto documentada (`0.0.1-alpha`).
- [Esfuerzo de lectura del código] Para describir la implementación con precisión se requiere leer el código fuente en detalle → Mitigación: la tarea de escritura incluye exploración del código como paso explícito.
