# Auditar codebase y escalar frontend

**User**
He auditado el codebase para identificar los problemas y proponer una arquitectura clean que me permita escalar la construcción de este frontend en una aplicación mas extensa, agregar nuevas aplicaciones y mejorar la mantenibilidad del código.

## Propuesta de arquitectura

### Problemas identificados

1. App.jsx demasiado grande (~2000 líneas)
   - Más de 100 estados locales
   - Lógica de negocio mezclada con UI
   - Difícil de mantener y escalar

2. Context API sobrecargado
   - Más de 100 propiedades en el contexto
   - Todo el estado global en un solo lugar
   - Difícil de rastrear dependencias

3. Falta de sistema de registro de aplicaciones
   - Aplicaciones hardcodeadas en App.jsx
   - No hay forma fácil de agregar nuevas apps
   - Lógica de apertura/cierre dispersa

4. Organización de carpetas
   - Componentes mezclados sin agrupación por feature
   - Funciones utilitarias dispersas

5. Acoplamiento fuerte
   - Componentes dependen directamente del contexto masivo
   - Difícil testear componentes individuales

---

## Propuesta de arquitectura limpia y escalable

### Estructura de carpetas propuesta

```
src/
├── core/                          # Núcleo del sistema
│   ├── window-manager/            # Gestión de ventanas
│   │   ├── WindowManager.jsx      # Componente principal
│   │   ├── useWindowManager.js    # Hook (ya existe)
│   │   └── windowRegistry.js      # Registro de ventanas
│   ├── desktop/                   # Sistema de escritorio
│   │   ├── Desktop.jsx
│   │   ├── useDesktop.js
│   │   └── iconManager.js
│   ├── context/                   # Contextos separados por dominio
│   │   ├── AppContext.js          # Contexto principal (reducido)
│   │   ├── DesktopContext.js      # Estado del escritorio
│   │   ├── WindowContext.js       # Estado de ventanas
│   │   ├── SettingsContext.js     # Configuraciones
│   │   └── index.js               # Provider combinado
│   └── hooks/                     # Hooks compartidos
│       ├── useDesktopIcons.js
│       ├── useDragAndDrop.js
│       └── useRightClick.js
│
├── apps/                          # Aplicaciones (modulares)
│   ├── registry/                  # Registro central de apps
│   │   ├── appRegistry.js         # Configuración de todas las apps
│   │   └── appTypes.js            # Tipos y constantes
│   ├── base/                      # Clase base para apps
│   │   ├── BaseApp.jsx            # Componente base
│   │   └── useApp.js              # Hook base
│   ├── poem/                      # Feature: Poemas
│   │   ├── PoemApp.jsx
│   │   ├── PoemContent.jsx        # (ya existe)
│   │   ├── poemService.js
│   │   └── index.js
│   ├── minesweeper/               # Feature: Buscaminas
│   │   ├── MinesweeperApp.jsx
│   │   ├── MinesweeperGame.jsx
│   │   └── index.js
│   ├── mail/                      # Feature: Mail
│   │   ├── MailApp.jsx
│   │   ├── MailFolder.jsx         # (ya existe)
│   │   └── index.js
│   └── [nueva-app]/               # Template para nuevas apps
│       ├── [AppName]App.jsx
│       ├── [AppName]Content.jsx
│       ├── [AppName]Service.js
│       └── index.js
│
├── services/                      # Lógica de negocio
│   ├── localStorage/
│   │   ├── storageService.js
│   │   └── storageKeys.js
│   ├── websocket/
│   │   └── chatService.js
│   └── fileSystem/
│       └── fileSystemService.js
│
├── components/                    # Componentes compartidos
│   ├── ui/                        # Componentes UI reutilizables
│   │   ├── Window/                # (ya existe, mover aquí)
│   │   ├── Button/
│   │   └── Icon/
│   ├── desktop/                   # Componentes del escritorio
│   │   ├── DesktopIcon/
│   │   ├── Taskbar/
│   │   └── StartMenu/
│   └── system/                    # Componentes del sistema
│       ├── Login/
│       ├── Shutdown/
│       └── Notification/
│
├── utils/                         # Utilidades
│   ├── functions/                 # (mover de components/function)
│   ├── constants/
│   └── helpers/
│
└── App.jsx                        # Reducido a ~100 líneas
```

---

### 1. Sistema de registro de aplicaciones

Crear un registro centralizado para registrar y gestionar aplicaciones:

```javascript
// src/apps/registry/appRegistry.js
export const appRegistry = {
  // Aplicaciones de ventana (usando Window component)
  windowApps: {
    'Poema': {
      id: 'Poema',
      name: 'Poema',
      icon: '/assets/file4.png',
      component: 'PoemContent',
      category: 'document',
      canOpenMultiple: true,
      defaultSize: { width: 600, height: 400 },
      minSize: { width: 300, height: 200 }
    },
    // ... más apps
  },
  
  // Aplicaciones de carpeta (usando EmptyFolder)
  folderApps: {
    'MyComputer': {
      id: 'MyComputer',
      name: 'My Computer',
      icon: '/assets/pc.png',
      component: 'MyComputer',
      color: 'rgba(31, 122, 206, 0.85)',
      size: 'small'
    },
    // ... más apps
  },
  
  // Aplicaciones standalone (componentes directos)
  standaloneApps: {
    'Store': {
      id: 'Store',
      name: 'Store',
      component: 'Store',
      alwaysVisible: false
    },
    // ... más apps
  }
};

// Función helper para obtener app config
export const getAppConfig = (appId, type = 'windowApps') => {
  return appRegistry[type]?.[appId];
};

// Función para registrar nueva app dinámicamente
export const registerApp = (appConfig, type = 'windowApps') => {
  appRegistry[type][appConfig.id] = appConfig;
};
```

---

### 2. Separación de contextos

Dividir el contexto masivo en contextos por dominio:

```javascript
// src/core/context/DesktopContext.js
import { createContext, useContext } from 'react';

const DesktopContext = createContext();

export const useDesktop = () => {
  const context = useContext(DesktopContext);
  if (!context) {
    throw new Error('useDesktop must be used within DesktopProvider');
  }
  return context;
};

export const DesktopProvider = ({ children, value }) => {
  return (
    <DesktopContext.Provider value={value}>
      {children}
    </DesktopContext.Provider>
  );
};
```

```javascript
// src/core/context/index.js - Provider combinado
export const AppProviders = ({ children }) => {
  const desktopState = useDesktopState(); // Hook personalizado
  const windowState = useWindowState();
  const settingsState = useSettingsState();
  
  return (
    <DesktopProvider value={desktopState}>
      <WindowProvider value={windowState}>
        <SettingsProvider value={settingsState}>
          {children}
        </SettingsProvider>
      </WindowProvider>
    </DesktopProvider>
  );
};
```

---

### 3. Hook personalizado para gestión de aplicaciones

```javascript
// src/core/hooks/useAppManager.js
import { useCallback } from 'react';
import { useWindowManager } from '../window-manager/useWindowManager';
import { getAppConfig } from '../../apps/registry/appRegistry';

export const useAppManager = () => {
  const windowManager = useWindowManager();
  
  const openApp = useCallback((appId, props = {}) => {
    const config = getAppConfig(appId);
    
    if (!config) {
      console.error(`App ${appId} not found in registry`);
      return;
    }
    
    // Determinar tipo de app y abrirla apropiadamente
    if (config.type === 'window') {
      windowManager.openWindow({
        id: appId,
        title: config.name,
        icon: config.icon,
        component: config.component,
        props,
        ...config.defaultSize
      });
    } else if (config.type === 'folder') {
      // Lógica para abrir carpetas
    }
  }, [windowManager]);
  
  const closeApp = useCallback((appId) => {
    windowManager.closeWindow(appId);
  }, [windowManager]);
  
  return {
    openApp,
    closeApp,
    windows: windowManager.windows,
    // ... más métodos
  };
};
```

---

### 4. Componente base para aplicaciones

```javascript
// src/apps/base/BaseApp.jsx
import { useContext } from 'react';
import Window from '../../components/ui/Window/Window';
import { useAppManager } from '../../core/hooks/useAppManager';

export const BaseApp = ({ appId, children, ...props }) => {
  const appManager = useAppManager();
  const appConfig = getAppConfig(appId);
  
  if (!appConfig) return null;
  
  return (
    <Window
      id={appId}
      title={appConfig.name}
      icon={appConfig.icon}
      onClose={() => appManager.closeApp(appId)}
      {...props}
    >
      {children}
    </Window>
  );
};
```

---

### 5. Template para nuevas aplicaciones

```javascript
// src/apps/[nueva-app]/index.js
import { NuevaAppApp } from './NuevaAppApp';
import { nuevaAppService } from './nuevaAppService';

export default {
  id: 'NuevaApp',
  name: 'Nueva App',
  icon: '/assets/nueva-app-icon.png',
  component: NuevaAppApp,
  category: 'utility',
  canOpenMultiple: false,
  defaultSize: { width: 500, height: 400 }
};

// src/apps/[nueva-app]/NuevaAppApp.jsx
import { BaseApp } from '../base/BaseApp';
import { NuevaAppContent } from './NuevaAppContent';

export const NuevaAppApp = ({ appId, ...props }) => {
  return (
    <BaseApp appId={appId} {...props}>
      <NuevaAppContent />
    </BaseApp>
  );
};

// src/apps/[nueva-app]/nuevaAppService.js
export const nuevaAppService = {
  // Lógica de negocio de la app
  getData: () => { /* ... */ },
  saveData: (data) => { /* ... */ }
};
```

---

### 6. App.jsx refactorizado

```javascript
// src/App.jsx (versión limpia)
import { AppProviders } from './core/context';
import { Desktop } from './core/desktop/Desktop';
import { Taskbar } from './components/desktop/Taskbar';
import { SystemComponents } from './components/system/SystemComponents';
import { AppManager } from './core/app-manager/AppManager';

function App() {
  return (
    <AppProviders>
      <SystemComponents />
      <Desktop />
      <Taskbar />
      <AppManager />
    </AppProviders>
  );
}

export default App;
```

---

### 7. Servicios para lógica de negocio

```javascript
// src/services/localStorage/storageService.js
export const storageService = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  },
  
  remove: (key) => {
    localStorage.removeItem(key);
  },
  
  clear: () => {
    localStorage.clear();
  }
};
```

---

### Beneficios

1. Escalabilidad: agregar apps es registrar una configuración
2. Mantenibilidad: código organizado por feature
3. Testabilidad: componentes y servicios aislados
4. Reutilización: componentes base y hooks compartidos
5. Separación de responsabilidades: UI, lógica y estado separados