import React from 'react';
import Window from '../../components/ui/Window/Window';
import { getAppConfig } from '../registry/appRegistry';
import PropTypes from 'prop-types';

/**
 * Base component for window-based applications
 * Wraps app content in a Window component
 */
export const BaseApp = ({ appId, children, ...props }) => {
  const appConfig = getAppConfig(appId);
  
  if (!appConfig) {
    console.error(`App ${appId} not found in registry`);
    return null;
  }
  
  return (
    <Window
      id={appId}
      title={appConfig.name}
      icon={appConfig.icon}
      {...props}
    >
      {children}
    </Window>
  );
};

BaseApp.propTypes = {
  appId: PropTypes.string.isRequired,
  children: PropTypes.node
};

