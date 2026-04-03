## 1. Fix

- [x] 1.1 En `src/App.jsx`, en el `useEffect` que observa `login`, reemplazar `setReadmeExpand(prev => ({ ...prev, show: true }))` por `handleShow('Readme')`

## 2. Verificación

- [x] 2.1 Verificar que la ventana README se abre automáticamente al login
- [x] 2.2 Verificar que al minimizar aparece el botón en la barra de tareas
- [x] 2.3 Verificar que al hacer clic en ese botón la ventana se restaura
