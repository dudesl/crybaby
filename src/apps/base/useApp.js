import { useCallback } from 'react';
import { getAppConfig } from '../registry/appRegistry';

/**
 * Base hook for application management
 */
export const useApp = (appId) => {
  const appConfig = getAppConfig(appId);
  
  const getConfig = useCallback(() => {
    return appConfig;
  }, [appConfig]);
  
  return {
    appConfig,
    getConfig,
    exists: !!appConfig
  };
};

