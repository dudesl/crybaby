import { useCallback } from 'react';
import { fileSystemService } from '../../services/fileSystem/fileSystemService';

/**
 * Hook for managing drag and drop operations
 * Extracted from App.jsx
 */
export const useDragAndDrop = ({
  setDragging,
  setDropTargetFolder,
  desktopIcon,
  setDesktopIcon,
  UserCreatedFolder,
  currentFolder,
  ResumeFolderRef,
  ProjectFolderRef,
  BinRef,
  DiskRef,
  PictureRef,
  UtilityRef,
  UserCreatedFolderRef,
  DesktopRef,
  setKey,
  setBinRestoreArr,
  sortDesktopIcons,
  setSortedIcon
}) => {
  
  /**
   * Handle drag start - detect which folder the icon is being dragged over
   */
  const handleOnDrag = useCallback((name, ref, type) => () => {
    setDragging(true);
    const iconRef = ref;
    
    if (!iconRef || !ResumeFolderRef?.current || !ProjectFolderRef?.current) return;

    const BinRect = BinRef.current?.getBoundingClientRect();
    const iconRect = iconRef.getBoundingClientRect();
    const resumeFolderRect = ResumeFolderRef.current.getBoundingClientRect();
    const projectFolderRect = ProjectFolderRef.current.getBoundingClientRect();
    const desktopRect = DesktopRef.current?.getBoundingClientRect();
    const diskRect = DiskRef.current?.getBoundingClientRect();
    const PictureRect = PictureRef.current?.getBoundingClientRect();
    const UtilityRect = UtilityRef.current?.getBoundingClientRect();

    const offset = 55;

    if (name === 'MyComputer' || name === 'RecycleBin') return;

    // Check for intersection with UserCreated folders
    for (let i = 0; i < UserCreatedFolderRef.current.length; i++) {
      const ref = UserCreatedFolderRef.current[i];
      if (ref && ref.current) {
        const folderRect = ref.current.getBoundingClientRect();

        if (
          iconRect.left < folderRect.right - offset &&
          iconRect.right > folderRect.left + offset &&
          iconRect.top < folderRect.bottom - offset &&
          iconRect.bottom > folderRect.top + offset
        ) {
          if (name === UserCreatedFolder[i].name) continue;
          setDropTargetFolder(UserCreatedFolder[i].name);
          return;
        }
      }
    }

    // Check utility
    if (
      iconRect.left < UtilityRect.right - offset &&
      iconRect.right > UtilityRect.left + offset &&
      iconRect.top < UtilityRect.bottom - offset &&
      iconRect.bottom > UtilityRect.top + offset
    ) {
      if (name === 'Utility') return;
      setDropTargetFolder('Utility');
    }
    // Check RecycleBin
    else if (
      iconRect.left < BinRect.right - offset &&
      iconRect.right > BinRect.left + offset &&
      iconRect.top < BinRect.bottom - offset &&
      iconRect.bottom > BinRect.top + offset
    ) {
      if (name === 'RecycleBin') return;
      setDropTargetFolder('RecycleBin');
    }
    // Check Picture folder
    else if (
      iconRect.left < PictureRect.right - offset &&
      iconRect.right > PictureRect.left + offset &&
      iconRect.top < PictureRect.bottom - offset &&
      iconRect.bottom > PictureRect.top + offset
    ) {
      if (name === 'Picture') return;
      setDropTargetFolder('Picture');
    }
    // Check Resume folder
    else if (
      iconRect.left < resumeFolderRect.right - offset &&
      iconRect.right > resumeFolderRect.left + offset &&
      iconRect.top < resumeFolderRect.bottom - offset &&
      iconRect.bottom > resumeFolderRect.top + offset
    ) {
      if (name === 'Resume') return;
      setDropTargetFolder('Resume');
    }
    // Check Project folder
    else if (
      iconRect.left < projectFolderRect.right - offset &&
      iconRect.right > projectFolderRect.left + offset &&
      iconRect.top < projectFolderRect.bottom - offset &&
      iconRect.bottom > projectFolderRect.top + offset
    ) {
      if (name === 'Project') return;
      setDropTargetFolder('Project');
    }
    // Check Disk (MyComputer)
    else if (
      iconRect.left < diskRect.right - offset &&
      iconRect.right > diskRect.left + offset &&
      iconRect.top < diskRect.bottom - offset &&
      iconRect.bottom > diskRect.top + offset
    ) {
      if (name === 'MyComputer') return;
      const validFolders = ['DiskC', 'DiskD', 'Resume', 'Project', 'Picture', 'RecycleBin', 'Utility', ...UserCreatedFolder.map(item => item.name)];
      if (validFolders.includes(currentFolder)) {
        setDropTargetFolder(currentFolder);
      }
    }
    // Check Desktop
    else if (
      iconRect.left < desktopRect.right &&
      iconRect.right > desktopRect.left &&
      iconRect.top < desktopRect.bottom &&
      iconRect.bottom > desktopRect.top
    ) {
      setDropTargetFolder('Desktop');
    }
    // Default to Desktop
    else {
      setDropTargetFolder('Desktop');
    }
  }, [
    setDragging,
    setDropTargetFolder,
    ResumeFolderRef,
    ProjectFolderRef,
    BinRef,
    DiskRef,
    PictureRef,
    UtilityRef,
    UserCreatedFolderRef,
    DesktopRef,
    UserCreatedFolder,
    currentFolder
  ]);

  /**
   * Handle drag stop - save icon position
   */
  const handleDragStop = useCallback((data, iconName, ref) => {
    const iconElement = ref;

    if (iconElement && sortDesktopIcons && setSortedIcon) {
      const { x, y } = iconElement.getBoundingClientRect();
      setDesktopIcon(prevIcons => {
        const updatedIcons = prevIcons.map(icon =>
          icon.name === iconName
            ? { ...icon, x: x, y: y }
            : icon
        );

        const sorted = sortDesktopIcons(updatedIcons);
        localStorage.setItem('icons', JSON.stringify(sorted));
        setSortedIcon(sorted);
        setKey(prev => prev + 1);
        return updatedIcons;
      });
    }
  }, [setDesktopIcon, sortDesktopIcons, setSortedIcon, setKey]);

  /**
   * Handle drop - move icon to folder
   */
  const handleDrop = useCallback((e, name, target, oldFolderID) => {
    setDragging(false);
    e.preventDefault();
    e.stopPropagation();

    if (!target || name === target) return;

    const droppedIcon = desktopIcon.find(icon => icon.name === name);
    if (!droppedIcon) return;

    if (droppedIcon.folderId === target) {
      setKey(prev => prev + 1);
      return;
    }

    // Handle RecycleBin
    if (target === 'RecycleBin') {
      fileSystemService.addToRestoreArray(name, oldFolderID);
    } else {
      fileSystemService.removeFromRestoreArray(name);
    }

    // Update icon folder
    const updatedIcons = fileSystemService.moveIconToFolder(name, target, oldFolderID);
    setDesktopIcon(updatedIcons);
    setDropTargetFolder('');
    setKey(prev => prev + 1);
  }, [
    setDragging,
    desktopIcon,
    setDesktopIcon,
    setDropTargetFolder,
    setKey
  ]);

  return {
    handleOnDrag,
    handleDragStop,
    handleDrop
  };
};

