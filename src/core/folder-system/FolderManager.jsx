import { fileSystemService } from '../../services/fileSystem/fileSystemService';

/**
 * Folder Manager
 * Manages folder operations and state
 */
export class FolderManager {
  /**
   * Get user created folders
   */
  static getUserFolders() {
    return fileSystemService.getUserFolders();
  }

  /**
   * Create a new user folder
   */
  static createFolder(name) {
    return fileSystemService.createUserFolder(name);
  }

  /**
   * Delete a folder
   */
  static deleteFolder(folderId, folders) {
    const updated = folders.filter(f => f.id !== folderId);
    fileSystemService.saveUserFolders(updated);
    return updated;
  }

  /**
   * Update folder state
   */
  static updateFolderState(folderId, newState, folders, setFolders) {
    const updated = folders.map(f =>
      f.id === folderId
        ? { ...f, ...newState }
        : f
    );
    fileSystemService.saveUserFolders(updated);
    setFolders(updated);
    return updated;
  }
}

