## MODIFIED Requirements

### Requirement: Ventana README de bienvenida con auto-apertura al login
El sistema SHALL mostrar automáticamente una ventana README de solo lectura inmediatamente después de que el usuario complete el login exitoso.

#### Scenario: Auto-apertura al iniciar sesión
- **WHEN** el usuario ingresa la contraseña correcta en la pantalla de login
- **THEN** el escritorio se muestra Y la ventana README aparece abierta automáticamente sin ninguna acción adicional del usuario

#### Scenario: La ventana aparece en la barra de tareas al minimizar
- **WHEN** el usuario hace clic en el botón de minimizar de la ventana README
- **THEN** la ventana se oculta Y aparece un botón en la barra de tareas inferior que permite restaurarla

#### Scenario: La ventana puede restaurarse desde la barra de tareas
- **WHEN** el usuario hace clic en el botón de la ventana README en la barra de tareas
- **THEN** la ventana README vuelve a ser visible en el escritorio
