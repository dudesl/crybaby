# Spec: README Welcome Window

## Purpose

Defines the behavior of the README welcome window that is automatically displayed after a successful login, providing the user with an orientation to the work and a changelog.

## Requirements

### Requirement: Ventana README de bienvenida con auto-apertura al login
El sistema SHALL mostrar automáticamente una ventana README de solo lectura inmediatamente después de que el usuario complete el login exitoso.

#### Scenario: Auto-apertura al iniciar sesión
- **WHEN** el usuario ingresa la contraseña correcta en la pantalla de login
- **THEN** el escritorio se muestra Y la ventana README aparece abierta automáticamente sin ninguna acción adicional del usuario

#### Scenario: La ventana es solo lectura
- **WHEN** el usuario intenta editar el contenido de la ventana README
- **THEN** el texto NO puede ser modificado

#### Scenario: La ventana respeta los controles estándar de ventana
- **WHEN** el usuario hace clic en el botón de minimizar, maximizar o cerrar
- **THEN** la ventana se comporta igual que el resto de las ventanas del sistema (minimiza al taskbar, maximiza a pantalla completa, cierra la ventana)

#### Scenario: La ventana aparece en la barra de tareas al minimizar
- **WHEN** el usuario hace clic en el botón de minimizar de la ventana README
- **THEN** la ventana se oculta Y aparece un botón en la barra de tareas inferior que permite restaurarla

#### Scenario: La ventana puede restaurarse desde la barra de tareas
- **WHEN** el usuario hace clic en el botón de la ventana README en la barra de tareas
- **THEN** la ventana README vuelve a ser visible en el escritorio

#### Scenario: La ventana es draggable
- **WHEN** el usuario arrastra la barra de título de la ventana README
- **THEN** la ventana se mueve libremente por el escritorio

### Requirement: Contenido de bienvenida y changelog
La ventana README SHALL mostrar un texto que oriente al usuario sobre la obra y funcione como punto de entrada y changelog.

#### Scenario: El contenido describe la obra sin ser exhaustivo
- **WHEN** el usuario lee el README
- **THEN** el texto explica qué es CryBaby y qué puede explorar, sin listar ni prescribir cada interacción específica

#### Scenario: El README incluye un changelog inicial
- **WHEN** el usuario lee el README
- **THEN** encuentra una sección de changelog con al menos la entrada de la versión `0.0.1-alpha`

### Requirement: Contenido externalizado en archivo de datos
El contenido del README SHALL residir en un archivo de datos separado del componente (`src/readmeContent.js`), exportando un string.

#### Scenario: Actualización del contenido sin tocar componentes
- **WHEN** se modifica el texto en `src/readmeContent.js`
- **THEN** el cambio se refleja en la ventana README sin modificar ningún componente React
