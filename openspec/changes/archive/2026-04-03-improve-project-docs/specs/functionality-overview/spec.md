## ADDED Requirements

### Requirement: Documento de overview de funcionalidades
El sistema SHALL incluir un archivo `docs/functionality-overview.md` que describa cada funcionalidad interactiva de CryBaby desde la perspectiva del usuario y del contenido poético.

#### Scenario: El documento cubre todas las funcionalidades principales
- **WHEN** se consulta `docs/functionality-overview.md`
- **THEN** el documento DEBE incluir secciones para: Login, Desktop/Escritorio, Drag & Drop, Personalización, MSN Messenger, Aplicaciones (Paint, Buscaminas, Winamp, Notepad, Calendario), Clippy, Sistema de Archivos y Presencia de Poemas

#### Scenario: Cada funcionalidad describe su rol poético
- **WHEN** se lee la descripción de una funcionalidad
- **THEN** DEBE explicar no solo qué hace técnicamente sino también cómo contribuye a la experiencia poética o narrativa de la obra

#### Scenario: El documento incluye versión documentada
- **WHEN** se abre el documento
- **THEN** DEBE indicar claramente la versión del proyecto que documenta (`0.0.1-alpha`)

### Requirement: Descripción de presencia de poemas en el sistema
El documento SHALL detallar cada vector a través del cual los poemas habitan la experiencia interactiva.

#### Scenario: Se documenta cada canal poético
- **WHEN** se revisa la sección de presencia de poemas
- **THEN** DEBE cubrir: Borrador de Email, MSN, mensajes de Clippy, RecycleBin y Escritorio
