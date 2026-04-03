# Spec: Notepad Component

## Purpose

Defines the behavior and interface of the Notepad component, including its editable and read-only modes.

## Requirements

### Requirement: Prop readOnly en Notepad
El componente `Notepad.jsx` SHALL aceptar un prop `readOnly` (boolean, default `false`) que cuando es `true` convierte el área de texto en solo lectura.

#### Scenario: Notepad en modo readOnly no permite edición
- **WHEN** Notepad recibe `readOnly={true}`
- **THEN** el `<textarea>` tiene el atributo `readOnly` activo y el usuario no puede modificar el texto

#### Scenario: Notepad sin prop readOnly mantiene comportamiento editable
- **WHEN** Notepad no recibe el prop `readOnly` o recibe `readOnly={false}`
- **THEN** el `<textarea>` se comporta exactamente igual que antes: editable por el usuario

#### Scenario: El cursor indica visualmente el modo readOnly
- **WHEN** el usuario posiciona el cursor sobre el textarea en modo readOnly
- **THEN** el cursor es `default` (no `text`), indicando que no es un campo editable
