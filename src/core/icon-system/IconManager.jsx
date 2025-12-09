import { fileSystemService } from '../../services/fileSystem/fileSystemService';
import { getAppConfig } from '../../apps/registry/appRegistry';

/**
 * Icon Manager
 * Manages desktop icons and their operations
 */
export class IconManager {
  /**
   * Get desktop icons
   */
  static getDesktopIcons() {
    return fileSystemService.getDesktopIcons();
  }

  /**
   * Save desktop icons
   */
  static saveDesktopIcons(icons) {
    fileSystemService.saveDesktopIcons(icons);
  }

  /**
   * Get icon by name
   */
  static getIconByName(name, icons) {
    return icons.find(icon => icon.name === name);
  }

  /**
   * Update icon position
   */
  static updateIconPosition(name, x, y, icons) {
    const updated = icons.map(icon =>
      icon.name === name
        ? { ...icon, x, y }
        : icon
    );
    this.saveDesktopIcons(updated);
    return updated;
  }

  /**
   * Move icon to folder
   */
  static moveIconToFolder(iconName, targetFolderId, oldFolderId) {
    return fileSystemService.moveIconToFolder(iconName, targetFolderId, oldFolderId);
  }

  /**
   * Delete icon
   */
  static deleteIcon(iconName) {
    return fileSystemService.deleteIcon(iconName);
  }

  /**
   * Check if icon exists in registry
   */
  static iconExists(name) {
    return getAppConfig(name) !== null;
  }

  /**
   * Sort icons by position
   */
  static sortIcons(icons) {
    if (!Array.isArray(icons)) return [];

    const lesserXItems = [];
    const sortedIcons = [...icons].sort((a, b) => {
      if (a.y === b.y) {
        if (a.x > b.x) {
          if (!lesserXItems.includes(a)) {
            lesserXItems.push(a);
          }
        }
      }
      return a.y - b.y;
    });

    const firstArr = sortedIcons.filter(item => !lesserXItems.includes(item));
    return [...firstArr, ...lesserXItems];
  }
}

