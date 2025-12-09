import { STORAGE_KEYS } from "./storageKeys";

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

      // Try to parse as JSON first
      try {
        return JSON.parse(item);
      } catch (parseError) {
        // If parsing fails, it might be a plain string (legacy format)
        // Return the string as-is for backward compatibility
        return item;
      }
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
      console.error("Error clearing localStorage:", error);
    }
  },

  /**
   * Check if a key exists in localStorage
   * @param {string} key - The storage key to check
   * @returns {boolean} True if key exists
   */
  has: (key) => {
    return localStorage.getItem(key) !== null;
  },
};

// Convenience methods using STORAGE_KEYS
export const storage = {
  // Generic get/set methods
  get: (key, defaultValue = null) => storageService.get(key, defaultValue),
  set: (key, value) => storageService.set(key, value),

  getIcons: () => storageService.get(STORAGE_KEYS.ICONS),
  setIcons: (value) => storageService.set(STORAGE_KEYS.ICONS, value),

  getUserFolders: () => storageService.get(STORAGE_KEYS.USER_FOLDERS, []),
  setUserFolders: (value) =>
    storageService.set(STORAGE_KEYS.USER_FOLDERS, value),

  // Background and Effect might be stored as plain strings (legacy format)
  getBackground: () => {
    const value = storageService.get(STORAGE_KEYS.BACKGROUND);
    // If it's already a string (legacy format), return it as-is
    if (typeof value === "string") return value;
    return value || null;
  },
  setBackground: (value) => {
    // Store as plain string for backward compatibility
    try {
      localStorage.setItem(STORAGE_KEYS.BACKGROUND, value);
    } catch (error) {
      console.error(`Error saving background to localStorage:`, error);
    }
  },

  getEffect: () => {
    const value = storageService.get(STORAGE_KEYS.EFFECT);
    // If it's already a string (legacy format), return it as-is
    if (typeof value === "string") return value;
    return value || null;
  },
  setEffect: (value) => {
    // Store as plain string for backward compatibility
    try {
      localStorage.setItem(STORAGE_KEYS.EFFECT, value);
    } catch (error) {
      console.error(`Error saving effect to localStorage:`, error);
    }
  },

  getIconSize: () => storageService.get(STORAGE_KEYS.ICON_SIZE),
  setIconSize: (value) => storageService.set(STORAGE_KEYS.ICON_SIZE, value),

  getBarColor: () => {
    const value = storageService.get(STORAGE_KEYS.BAR_COLOR);
    // If it's already a string (legacy format), return it as-is
    if (typeof value === "string") return value;
    return value || null;
  },
  setBarColor: (value) => {
    // Store as plain string for backward compatibility
    try {
      localStorage.setItem(STORAGE_KEYS.BAR_COLOR, value);
    } catch (error) {
      console.error(`Error saving barColor to localStorage:`, error);
    }
  },

  getUsername: () => {
    const value = storageService.get(STORAGE_KEYS.USERNAME);
    // If it's already a string (legacy format), return it as-is
    if (typeof value === "string") return value;
    return value || "";
  },
  setUsername: (value) => {
    // Store as plain string for backward compatibility
    try {
      localStorage.setItem(STORAGE_KEYS.USERNAME, value);
    } catch (error) {
      console.error(`Error saving username to localStorage:`, error);
    }
  },

  getRestoreArray: () => storageService.get(STORAGE_KEYS.RESTORE_ARRAY, []),
  setRestoreArray: (value) =>
    storageService.set(STORAGE_KEYS.RESTORE_ARRAY, value),

  getTheme: () => {
    const value = storageService.get(STORAGE_KEYS.THEME);
    // If it's already a string (legacy format), return it as-is
    if (typeof value === "string") return value;
    return value || null;
  },
  setTheme: (value) => {
    // Store as plain string for backward compatibility
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, value);
    } catch (error) {
      console.error(`Error saving theme to localStorage:`, error);
    }
  },
};
