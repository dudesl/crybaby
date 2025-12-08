import { STORAGE_KEYS } from './storageKeys';

/**
 * Service for managing localStorage operations
 * Provides safe get/set/remove/clear methods with error handling
 */
export const storageService = {
  /**
   * Get a value from localStorage
   * @param {string} key - The storage key
   * @param {*} defaultValue - Default value if key doesn't exist
   * @returns {*} The parsed value or defaultValue
   */
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue;
      return JSON.parse(item);
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return defaultValue;
    }
  },

  /**
   * Set a value in localStorage
   * @param {string} key - The storage key
   * @param {*} value - The value to store (will be JSON stringified)
   */
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  },

  /**
   * Remove a key from localStorage
   * @param {string} key - The storage key to remove
   */
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
    }
  },

  /**
   * Clear all localStorage
   */
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },

  /**
   * Check if a key exists in localStorage
   * @param {string} key - The storage key to check
   * @returns {boolean} True if key exists
   */
  has: (key) => {
    return localStorage.getItem(key) !== null;
  }
};

// Convenience methods using STORAGE_KEYS
export const storage = {
  getIcons: () => storageService.get(STORAGE_KEYS.ICONS),
  setIcons: (value) => storageService.set(STORAGE_KEYS.ICONS, value),
  
  getUserFolders: () => storageService.get(STORAGE_KEYS.USER_FOLDERS, []),
  setUserFolders: (value) => storageService.set(STORAGE_KEYS.USER_FOLDERS, value),
  
  getBackground: () => storageService.get(STORAGE_KEYS.BACKGROUND),
  setBackground: (value) => storageService.set(STORAGE_KEYS.BACKGROUND, value),
  
  getEffect: () => storageService.get(STORAGE_KEYS.EFFECT),
  setEffect: (value) => storageService.set(STORAGE_KEYS.EFFECT, value),
  
  getIconSize: () => storageService.get(STORAGE_KEYS.ICON_SIZE),
  setIconSize: (value) => storageService.set(STORAGE_KEYS.ICON_SIZE, value),
  
  getBarColor: () => storageService.get(STORAGE_KEYS.BAR_COLOR),
  setBarColor: (value) => storageService.set(STORAGE_KEYS.BAR_COLOR, value),
  
  getUsername: () => storageService.get(STORAGE_KEYS.USERNAME, ''),
  setUsername: (value) => storageService.set(STORAGE_KEYS.USERNAME, value),
  
  getRestoreArray: () => storageService.get(STORAGE_KEYS.RESTORE_ARRAY, []),
  setRestoreArray: (value) => storageService.set(STORAGE_KEYS.RESTORE_ARRAY, value),
  
  getTheme: () => storageService.get(STORAGE_KEYS.THEME),
  setTheme: (value) => storageService.set(STORAGE_KEYS.THEME, value)
};

