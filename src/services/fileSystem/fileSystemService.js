import { storage } from '../localStorage/storageService';
import iconInfo from '../../icon.json';

/**
 * Service for managing file system operations (icons, folders, etc.)
 */
export const fileSystemService = {
  /**
   * Get desktop icons
   * @returns {Array} Array of icon objects
   */
  getDesktopIcons: () => {
    const localItems = storage.getIcons();
    const deleteIcon = ['Cat', 'AiAgent', 'Winamp', 'Paint', '3dObject'];
    const filteredItems = iconInfo.filter(item => !deleteIcon.includes(item.name));
    return localItems || filteredItems;
  },

  /**
   * Save desktop icons
   * @param {Array} icons - Array of icon objects
   */
  saveDesktopIcons: (icons) => {
    storage.setIcons(icons);
  },

  /**
   * Get user created folders
   * @returns {Array} Array of folder objects
   */
  getUserFolders: () => {
    const folders = storage.getUserFolders();
    return folders.map(folder => ({
      ...folder,
      id: folder.id || null,
      expand: false,
      show: false,
      hide: false,
      focusItem: false,
      x: 0,
      y: 0,
      zIndex: 1,
    }));
  },

  /**
   * Save user created folders
   * @param {Array} folders - Array of folder objects
   */
  saveUserFolders: (folders) => {
    storage.setUserFolders(folders);
  },

  /**
   * Create a new user folder
   * @param {string} name - Folder name
   * @returns {Object} New folder object
   */
  createUserFolder: (name) => {
    const checkedNameNoSpace = name.trim().replace(/\s+/g, '');
    const id = `folder-${Date.now()}`;
    
    const newFolder = {
      id,
      pic: "Project",
      name: checkedNameNoSpace,
      type: "folder",
      folderId: "Desktop",
      size: "2000",
      x: 1,
      y: 1,
    };

    const newStateFolder = {
      id,
      name: checkedNameNoSpace,
      expand: false,
      show: false,
      hide: false,
      focusItem: false,
      x: 0,
      y: 0,
      zIndex: 1,
    };

    // Add to desktop icons
    const currentIcons = fileSystemService.getDesktopIcons();
    fileSystemService.saveDesktopIcons([...currentIcons, newFolder]);

    // Add to user folders
    const currentFolders = fileSystemService.getUserFolders();
    fileSystemService.saveUserFolders([...currentFolders, newStateFolder]);

    return { icon: newFolder, state: newStateFolder };
  },

  /**
   * Delete an icon from desktop
   * @param {string} iconName - Name of icon to delete
   */
  deleteIcon: (iconName) => {
    const icons = fileSystemService.getDesktopIcons();
    const updatedIcons = icons.filter(icon => icon.name !== iconName);
    fileSystemService.saveDesktopIcons(updatedIcons);
    return updatedIcons;
  },

  /**
   * Move icon to folder
   * @param {string} iconName - Name of icon
   * @param {string} targetFolderId - Target folder ID
   * @param {string} oldFolderId - Old folder ID
   */
  moveIconToFolder: (iconName, targetFolderId, oldFolderId) => {
    const icons = fileSystemService.getDesktopIcons();
    const icon = icons.find(i => i.name === iconName);
    
    if (!icon) return icons;
    
    if (icon.folderId === targetFolderId) {
      return icons; // Already in target folder
    }

    const updatedIcons = icons.map(i =>
      i.name === iconName
        ? { ...i, folderId: targetFolderId }
        : i
    );

    fileSystemService.saveDesktopIcons(updatedIcons);
    return updatedIcons;
  },

  /**
   * Get restore array (for recycle bin)
   * @returns {Array} Restore array
   */
  getRestoreArray: () => {
    return storage.getRestoreArray();
  },

  /**
   * Save restore array
   * @param {Array} restoreArray - Restore array
   */
  saveRestoreArray: (restoreArray) => {
    storage.setRestoreArray(restoreArray);
  },

  /**
   * Add to restore array
   * @param {string} iconName - Icon name
   * @param {string} oldFolder - Old folder ID
   */
  addToRestoreArray: (iconName, oldFolder) => {
    const restoreArray = fileSystemService.getRestoreArray();
    const updated = [
      ...restoreArray,
      { name: iconName, OldFolder: oldFolder }
    ];
    fileSystemService.saveRestoreArray(updated);
    return updated;
  },

  /**
   * Remove from restore array
   * @param {string} iconName - Icon name
   */
  removeFromRestoreArray: (iconName) => {
    const restoreArray = fileSystemService.getRestoreArray();
    const updated = restoreArray.filter(item => item.name !== iconName);
    fileSystemService.saveRestoreArray(updated);
    return updated;
  }
};

