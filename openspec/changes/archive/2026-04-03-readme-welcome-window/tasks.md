## 1. Contenido del README

- [x] 1.1 Crear `src/readmeContent.js` con el texto de bienvenida: descripción de la obra, qué puede explorar el usuario y una sección de changelog con la entrada `0.0.1-alpha`

## 2. Modificar Notepad para soportar readOnly

- [x] 2.1 Agregar el prop `readOnly = false` a la desestructuración de props en `Notepad.jsx`
- [x] 2.2 Agregar el atributo `readOnly={readOnly}` al `<textarea>` en `Notepad.jsx`
- [x] 2.3 Agregar estilo inline `cursor: 'default'` al `<textarea>` cuando `readOnly` es `true`

## 3. Registrar el estado ReadmeExpand en App.jsx

- [x] 3.1 Declarar `const [ReadmeExpand, setReadmeExpand] = useState({expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1})` en `App.jsx`
- [x] 3.2 Agregar `ReadmeExpand` y `setReadmeExpand` al objeto `value` del `UserContext.Provider` en App.jsx

## 4. Registrar la ventana en el taskbar

- [x] 4.1 Agregar la entrada de `ReadmeExpand` al array de setters del taskbar en App.jsx (buscar el array que contiene `PatchExpand` con nombre, setter, color y size)

## 5. Auto-apertura al login

- [x] 5.1 Agregar un `useEffect` en App.jsx que observe el estado `login`: cuando `login === false`, hacer `setReadmeExpand(prev => ({ ...prev, show: true }))`

## 6. Renderizar la instancia README de Notepad

- [x] 6.1 Agregar `import readmeContent from './readmeContent'` en `App.jsx`
- [x] 6.2 Agregar la instancia `<Notepad state={ReadmeExpand} setState={setReadmeExpand} content={readmeContent} title="README.TXT - Notepad" id="Readme" readOnly={true} />` en el JSX de App.jsx, junto al resto de las instancias de ventanas

## 7. Verificación

- [x] 7.1 Verificar que al hacer login la ventana README se abre automáticamente
- [x] 7.2 Verificar que el contenido no es editable
- [x] 7.3 Verificar que la ventana puede minimizarse, maximizarse, cerrarse y arrastrarse
- [x] 7.4 Verificar que la instancia editable de Notepad sigue funcionando correctamente (el prop `readOnly` no afecta la instancia por defecto)
