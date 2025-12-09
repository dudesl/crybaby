import { APP_TYPES, DEFAULT_WINDOW_SIZES } from "./appTypes";
import { imageMapping } from "../../utils/functions/appFunctions";

/**
 * Central registry for all applications
 * This replaces the ObjectState() function from App.jsx
 */
export const appRegistry = {
  // Window-based applications (use Window component)
  windowApps: {
    "Poema 0": {
      id: "Poema 0",
      name: "Poema 0",
      icon: imageMapping("Poema 0"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 1": {
      id: "Poema 1",
      name: "Poema 1",
      icon: imageMapping("Poema 1"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 2": {
      id: "Poema 2",
      name: "Poema 2",
      icon: imageMapping("Poema 2"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 3": {
      id: "Poema 3",
      name: "Poema 3",
      icon: imageMapping("Poema 3"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 4": {
      id: "Poema 4",
      name: "Poema 4",
      icon: imageMapping("Poema 4"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 5": {
      id: "Poema 5",
      name: "Poema 5",
      icon: imageMapping("Poema 5"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 6": {
      id: "Poema 6",
      name: "Poema 6",
      icon: imageMapping("Poema 6"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 7": {
      id: "Poema 7",
      name: "Poema 7",
      icon: imageMapping("Poema 7"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 8": {
      id: "Poema 8",
      name: "Poema 8",
      icon: imageMapping("Poema 8"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
    "Poema 9": {
      id: "Poema 9",
      name: "Poema 9",
      icon: imageMapping("Poema 9"),
      component: "PoemContent",
      type: APP_TYPES.WINDOW_APP,
      canOpenMultiple: true,
      defaultSize: DEFAULT_WINDOW_SIZES.MEDIUM,
      minSize: { width: 300, height: 200 },
    },
  },

  // Folder-based applications (use EmptyFolder component)
  folderApps: {
    About: {
      id: "About",
      name: "About",
      icon: imageMapping("About"),
      component: "MyBioFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(46, 108, 176, 0.85)",
      size: "small",
    },
    Resume: {
      id: "Resume",
      name: "Resume",
      icon: imageMapping("Resume"),
      component: "ResumeFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(65, 138, 68, 0.85)",
      size: "small",
    },
    Project: {
      id: "Project",
      name: "Project",
      icon: imageMapping("Project"),
      component: "ProjectFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(211, 117, 0, 0.85)",
      size: "small",
    },
    Picture: {
      id: "Picture",
      name: "Picture",
      icon: imageMapping("Picture"),
      component: "EmptyFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(85, 50, 148, 0.85)",
      size: "large",
    },
    Mail: {
      id: "Mail",
      name: "Mail",
      icon: imageMapping("Mail"),
      component: "MailFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(178, 26, 77, 0.85)",
      size: "small",
    },
    MyComputer: {
      id: "MyComputer",
      name: "My Computer",
      icon: imageMapping("MyComputer"),
      component: "MyComputer",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(31, 122, 206, 0.85)",
      size: "small",
    },
    RecycleBin: {
      id: "RecycleBin",
      name: "Recycle Bin",
      icon: imageMapping("RecycleBin"),
      component: "EmptyFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(64, 135, 66, 0.85)",
      size: "small",
    },
    Paint: {
      id: "Paint",
      name: "Paint",
      icon: imageMapping("Paint"),
      component: "EmptyFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(193, 178, 46, 0.85)",
      size: "small",
      paintMode: true,
    },
    Utility: {
      id: "Utility",
      name: "Utility",
      icon: imageMapping("Utility"),
      component: "EmptyFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(116, 85, 54, 0.85)",
      size: "small",
    },
    Photo: {
      id: "Photo",
      name: "Photo",
      icon: imageMapping("Photo"),
      component: "EmptyFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(0, 120, 93, 0.85)",
      size: "small",
      photoMode: true,
    },
  },

  // Standalone applications (render directly, no Window wrapper)
  standaloneApps: {
    Store: {
      id: "Store",
      name: "Store",
      component: "Store",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
      color: "rgba(132, 140, 207, 0.85)",
      size: "small",
    },
    TaskManager: {
      id: "TaskManager",
      name: "Task Manager",
      component: "TaskManager",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
      color: "rgba(218, 160, 109, 0.85)",
      size: "small",
    },
    Patch: {
      id: "Patch",
      name: "Patch",
      component: "Patch",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
      color: "rgba(86, 114, 122, 0.85)",
      size: "small",
    },
    SpinningCat: {
      id: "SpinningCat",
      name: "Spinning Cat",
      component: "SpinningCat",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
    NewsApp: {
      id: "NewsApp",
      name: "News",
      component: "NewsApp",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
    Shutdown: {
      id: "Shutdown",
      name: "Shutdown",
      component: "Shutdown",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
    Notification: {
      id: "Notification",
      name: "Notification",
      component: "Notification",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
    RightClickWindows: {
      id: "RightClickWindows",
      name: "Context Menu",
      component: "RightClickWindows",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
    WindowsDragLogin: {
      id: "WindowsDragLogin",
      name: "Login",
      component: "WindowsDragLogin",
      type: APP_TYPES.STANDALONE_APP,
      alwaysVisible: false,
    },
  },

  // Special applications with custom handling
  specialApps: {
    Nft: {
      id: "Nft",
      name: "Nft",
      icon: imageMapping("Nft"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(142, 29, 126, 0.85)",
      size: "small",
      opensInBrowser: true,
    },
    Note: {
      id: "Note",
      name: "Note",
      icon: imageMapping("Note"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(114, 81, 54, 0.85)",
      size: "small",
      opensInBrowser: true,
    },
    AiAgent: {
      id: "AiAgent",
      name: "AI Agent",
      icon: imageMapping("AiAgent"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(82, 117, 132, 0.85)",
      size: "small",
      opensInBrowser: true,
    },
    "3dObject": {
      id: "3dObject",
      name: "3D Object",
      icon: imageMapping("3dObject"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(0, 159, 186, 0.85)",
      size: "small",
      opensInBrowser: true,
    },
    Fortune: {
      id: "Fortune",
      name: "Fortune",
      icon: imageMapping("Fortune"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(224, 88, 43, 0.85)",
      size: "small",
      opensInBrowser: true,
    },
    Winamp: {
      id: "Winamp",
      name: "Winamp",
      icon: imageMapping("Winamp"),
      component: "WinampPlayer",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(105, 136, 145, 0.85)",
      size: "small",
    },
    ResumeFile: {
      id: "ResumeFile",
      name: "Resume File",
      icon: imageMapping("ResumeFile"),
      component: "ResumeFile",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(133, 165, 67, 0.85)",
      size: "small",
    },
    MineSweeper: {
      id: "MineSweeper",
      name: "Mine Sweeper",
      icon: imageMapping("MineSweeper"),
      component: "MineSweeper",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(187, 51, 48, 0.85)",
      size: "small",
    },
    MSN: {
      id: "MSN",
      name: "MSN",
      icon: imageMapping("MSN"),
      component: "MsnFolder",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(52, 70, 143, 0.85)",
      size: "small",
    },
    Internet: {
      id: "Internet",
      name: "Internet",
      icon: imageMapping("Internet"),
      component: "OpenProject",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(0, 159, 186, 0.85)",
      size: "small",
    },
    Settings: {
      id: "Settings",
      name: "Settings",
      icon: imageMapping("Settings"),
      component: "BgSetting",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(140, 140, 140, 0.85)",
      size: "small",
    },
    Run: {
      id: "Run",
      name: "Run",
      icon: imageMapping("Run"),
      component: "Run",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(86, 114, 122, 0.85)",
      size: "small",
    },
    Bitcoin: {
      id: "Bitcoin",
      name: "Bitcoin",
      icon: imageMapping("Bitcoin"),
      component: "BTC",
      type: APP_TYPES.FOLDER_APP,
      color: "rgba(132, 140, 207, 0.85)",
      size: "small",
    },
  },
};

/**
 * Get app configuration by ID
 * @param {string} appId - Application ID
 * @param {string} type - Type to search in (optional, searches all if not provided)
 * @returns {Object|null} App configuration or null if not found
 */
export const getAppConfig = (appId, type = null) => {
  if (type) {
    return appRegistry[type]?.[appId] || null;
  }

  // Search in all categories
  for (const category of Object.keys(appRegistry)) {
    if (appRegistry[category][appId]) {
      return appRegistry[category][appId];
    }
  }

  return null;
};

/**
 * Register a new application
 * @param {Object} appConfig - Application configuration
 * @param {string} type - Type of app (windowApps, folderApps, standaloneApps, specialApps)
 */
export const registerApp = (appConfig, type = "windowApps") => {
  if (!appRegistry[type]) {
    console.error(`Invalid app type: ${type}`);
    return;
  }
  appRegistry[type][appConfig.id] = {
    ...appConfig,
    type:
      type === "windowApps"
        ? APP_TYPES.WINDOW_APP
        : type === "folderApps"
        ? APP_TYPES.FOLDER_APP
        : APP_TYPES.STANDALONE_APP,
  };
};

/**
 * Get all applications of a specific type
 * @param {string} type - Type of apps to get
 * @returns {Array} Array of app configurations
 */
export const getAllApps = (type = null) => {
  if (type) {
    return Object.values(appRegistry[type] || {});
  }

  // Return all apps from all categories
  const allApps = [];
  for (const category of Object.keys(appRegistry)) {
    allApps.push(...Object.values(appRegistry[category]));
  }
  return allApps;
};

/**
 * Check if an app exists
 * @param {string} appId - Application ID
 * @returns {boolean} True if app exists
 */
export const appExists = (appId) => {
  return getAppConfig(appId) !== null;
};
