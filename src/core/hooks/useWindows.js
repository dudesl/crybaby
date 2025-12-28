import { useWindowManager } from "../window-manager/useWindowManager";
import { WindowStateManager } from "../window-manager/windowStateManager";
import { windowHelpers } from "../window-manager/windowHelpers";

/**
 * Hook for window management
 * Handles window state and operations
 */
export const useWindows = (
  windowStates,
  UserCreatedFolder,
  maxZindexRef,
  tap,
  setTap,
  desktopIcon,
  setDesktopIcon
) => {
  const windowManager = useWindowManager();

  // Create ObjectState function
  const ObjectState = () => {
    return WindowStateManager.getObjectState(windowStates, UserCreatedFolder);
  };

  // Window helper functions
  const handleSetFocusItemTrue = (name, setDesktopIcon) => {
    return windowHelpers.handleSetFocusItemTrue(
      name,
      maxZindexRef,
      ObjectState,
      setDesktopIcon
    );
  };

  const inlineStyleExpand = (name) => {
    return windowHelpers.inlineStyleExpand(name, ObjectState);
  };

  const inlineStyle = (name) => {
    return windowHelpers.inlineStyle(name, ObjectState);
  };

  const iconFocusIcon = (name) => {
    return windowHelpers.iconFocusIcon(
      name,
      desktopIcon,
      setDesktopIcon,
      ObjectState
    );
  };

  const deleteTap = (name) => {
    return windowHelpers.deleteTap(
      name,
      tap,
      setTap,
      ObjectState,
      windowManager
    );
  };

  return {
    windowManager,
    ObjectState,
    handleSetFocusItemTrue,
    inlineStyleExpand,
    inlineStyle,
    iconFocusIcon,
    deleteTap,
  };
};
