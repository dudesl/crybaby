import { useDesktopState } from "../desktop/useDesktopState";
import { useDesktopActions } from "../desktop/useDesktopActions";
import { useDragAndDrop } from "./useDragAndDrop";
import { WindowStateManager } from "../window-manager/windowStateManager";
import { useWindowManager } from "../window-manager/useWindowManager";

/**
 * Hook for desktop management
 * Combines desktop state, actions, and drag & drop
 */
export const useDesktop = (windowStates, allPicture) => {
  const desktopState = useDesktopState();
  const windowManager = useWindowManager();

  // Create ObjectState function for compatibility
  const ObjectState = () => {
    return WindowStateManager.getObjectState(
      windowStates,
      desktopState.UserCreatedFolder
    );
  };

  const desktopActions = useDesktopActions({
    setRightClickDefault: desktopState.setRightClickDefault,
    tap: desktopState.tap,
    setTap: desktopState.setTap,
    windowManager,
    file4: null, // Will be passed from App
    desktopIcon: desktopState.desktopIcon,
    setDesktopIcon: desktopState.setDesktopIcon,
    allPicture,
    setCurrentPhoto: desktopState.setCurrentPhoto,
    setRegErrorPopUp: null, // Will be passed from App
    setRegErrorPopUpVal: null, // Will be passed from App
    maxZindexRef: null, // Will be passed from App
    ObjectState,
    setOpenProjectExpand: null, // Will be passed from App
    setProjectUrl: null, // Will be passed from App
    setStartActive: desktopState.setStartActive,
    setTileScreen: null, // Will be passed from App
    PatchExpand: null, // Will be passed from App
  });

  const dragAndDrop = useDragAndDrop({
    setDragging: desktopState.setDragging,
    setDropTargetFolder: desktopState.setDropTargetFolder,
    desktopIcon: desktopState.desktopIcon,
    setDesktopIcon: desktopState.setDesktopIcon,
    UserCreatedFolder: desktopState.UserCreatedFolder,
    currentFolder: desktopState.currentFolder,
    ResumeFolderRef: desktopState.ResumeFolderRef,
    ProjectFolderRef: desktopState.ProjectFolderRef,
    BinRef: desktopState.BinRef,
    DiskRef: desktopState.DiskRef,
    PictureRef: desktopState.PictureRef,
    UtilityRef: desktopState.UtilityRef,
    UserCreatedFolderRef: desktopState.UserCreatedFolderRef,
    DesktopRef: desktopState.DesktopRef,
    setKey: desktopState.setKey,
    setBinRestoreArr: null, // Will be passed from App
  });

  return {
    ...desktopState,
    ...desktopActions,
    ...dragAndDrop,
    ObjectState,
    windowManager,
  };
};
