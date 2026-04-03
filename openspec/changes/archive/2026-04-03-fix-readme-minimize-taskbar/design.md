## Context

`handleShow(name)` en App.jsx es la función central para abrir ventanas. Además de setear `show: true` en el estado de la ventana, agrega el nombre al array `tap` via `setTap`. El Footer usa `tap` para renderizar los botones de la barra de tareas. El `useEffect` de auto-apertura del README usaba `setReadmeExpand` directamente, bypaseando `handleShow` y por ende nunca registrando la ventana en `tap`.

## Goals / Non-Goals

**Goals:**
- Que `handleShow('Readme')` sea el punto de entrada para abrir la ventana README, igual que el resto de las ventanas.

**Non-Goals:**
- Ningún otro cambio de comportamiento.

## Decisions

### Usar `handleShow('Readme')` en el `useEffect`

`handleShow` ya encuentra `ReadmeExpand` en `ObjectState()` (el array con todos los estados de ventana), la abre y la registra en `tap`. Es el mecanismo correcto y consistente con el resto del sistema.

**Alternativa descartada:** agregar `setTap(prev => [...prev, 'Readme'])` directamente en el `useEffect` además del `setReadmeExpand`. Funciona, pero duplica lógica que `handleShow` ya maneja.

## Risks / Trade-offs

- Ninguno. `handleShow('Readme')` está cubierto por el array `ObjectState()` que ya incluye la entrada 'Readme' desde la implementación anterior.
