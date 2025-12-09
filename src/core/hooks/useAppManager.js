import { useCallback } from 'react';
import { useWindowManager } from '../window-manager/useWindowManager';
import { getAppConfig, APP_TYPES } from '../../apps/registry/appRegistry';

/**
 * Hook for managing application lifecycle
 * Handles opening, closing, and state management of apps
 */
export const useAppManager = () => {
  const windowManager = useWindowManager();
  
  /**
   * Open an application
   * @param {string} appId - Application ID
   * @param {Object} props - Props to pass to the app component
   */
  const openApp = useCallback((appId, props = {}) => {
    const config = getAppConfig(appId);
    
    if (!config) {
      console.error(`App ${appId} not found in registry`);
      return;
    }
    
    // Handle window-based apps
    if (config.type === APP_TYPES.WINDOW_APP) {
      windowManager.openWindow({
        id: appId,
        title: config.name,
        icon: config.icon,
        component: config.component,
        props,
        ...(config.defaultSize || { width: 600, height: 400 }),
        minWidth: config.minSize?.width || 300,
        minHeight: config.minSize?.height || 200
      });
    }
    // Folder and standalone apps are handled differently
    // They use their own state management
  }, [windowManager]);
  
  /**
   * Close an application
   * @param {string} appId - Application ID
   */
  const closeApp = useCallback((appId) => {
    const config = getAppConfig(appId);
    
    if (config?.type === APP_TYPES.WINDOW_APP) {
      windowManager.closeWindow(appId);
    }
    // Other app types handle their own closing
  }, [windowManager]);
  
  /**
   * Get application state
   * @param {string} appId - Application ID
   * @returns {Object|null} App state or null
   */
  const getAppState = useCallback((appId) => {
    const config = getAppConfig(appId);
    
    if (config?.type === APP_TYPES.WINDOW_APP) {
      const window = windowManager.windows.find(w => w.id === appId);
      return window || null;
    }
    
    return null;
  }, [windowManager]);
  
  return {
    openApp,
    closeApp,
    getAppState,
    windows: windowManager.windows,
    windowManager
  };
};

