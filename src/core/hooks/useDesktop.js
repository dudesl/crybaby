import { useDesktopState } from "../desktop/useDesktopState";
import { useDesktopActions } from "../desktop/useDesktopActions";
import { useDragAndDrop } from "./useDragAndDrop";
import { WindowStateManager } from "../window-manager/windowStateManager";
import { useWindowManager } from "../window-manager/useWindowManager";

/**
 * Hook for desktop management
 * Combines desktop state, actions, and drag & drop
 */
export const useDesktop = (
  windowStates,
  allPicture,
  {
    setTileScreen,
    maxZindexRef,
    PatchExpand,
    setRegErrorPopUp,
    setRegErrorPopUpVal,
    setOpenProjectExpand,
    setProjectUrl,
    setBinRestoreArr,
    setStartActive,
    file4,
  } = {}
) => {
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
    file4,
    desktopIcon: desktopState.desktopIcon,
    setDesktopIcon: desktopState.setDesktopIcon,
    allPicture,
    setCurrentPhoto: desktopState.setCurrentPhoto,
    setRegErrorPopUp,
    setRegErrorPopUpVal,
    maxZindexRef,
    ObjectState,
    setOpenProjectExpand,
    setProjectUrl,
    setStartActive,
    setTileScreen,
    PatchExpand,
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
    setBinRestoreArr,
    sortDesktopIcons: desktopState.sortDesktopIcons,
    setSortedIcon: desktopState.setSortedIcon,
  });

  return {
    ...desktopState,
    ...desktopActions,
    ...dragAndDrop,
    ObjectState,
    windowManager,
  };
};
