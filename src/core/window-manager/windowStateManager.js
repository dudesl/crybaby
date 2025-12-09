import { getAllApps, getAppConfig } from '../../apps/registry/appRegistry';

/**
 * Window State Manager
 * Replaces ObjectState() function from App.jsx
 * Provides a unified interface to manage window states
 */
export class WindowStateManager {
  constructor(windowStates, userCreatedFolders) {
    this.windowStates = windowStates;
    this.userCreatedFolders = userCreatedFolders;
  }

  /**
   * Get all window states (replaces ObjectState())
   * @param {Object} windowStates - Object containing all window state setters and states
   * @param {Array} userCreatedFolders - Array of user created folders
   * @returns {Array} Array of window state objects
   */
  static getObjectState(windowStates, userCreatedFolders = []) {
    const {
      setMybioExpand, MybioExpand,
      setResumeExpand, ResumeExpand,
      setProjectExpand, ProjectExpand,
      setPictureExpand, pictureExpand,
      setMailExpand, MailExpand,
      setNftExpand, NftExpand,
      setNoteExpand, NoteExpand,
      setOpenProjectExpand, openProjectExpand,
      setWinampExpand, WinampExpand,
      setResumeFileExpand, ResumeFileExpand,
      setMineSweeperExpand, MineSweeperExpand,
      setMSNExpand, MSNExpand,
      setBgSettingExpand, BgSettingExpand,
      setRunExpand, RunExpand,
      setMyComputerExpand, MyComputerExpand,
      setPatchExpand, PatchExpand,
      setPhotoOpenExpand, photoOpenExpand,
      setBinExpand, BinExpand,
      setPaintExpand, PaintExpand,
      setUtilityExpand, UtilityExpand,
      setTaskManagerExpand, TaskManagerExpand,
      setStoreExpand, StoreExpand,
      setBtcShow, btcShow,
      setUserCreatedFolder
    } = windowStates;

    return [
      { name: 'About', setter: setMybioExpand, usestate: MybioExpand, color: 'rgba(46, 108, 176, 0.85)', size: 'small' },
      { name: 'Resume', setter: setResumeExpand, usestate: ResumeExpand, color: 'rgba(65, 138, 68, 0.85)', size: 'small' },
      { name: 'Project', setter: setProjectExpand, usestate: ProjectExpand, color: 'rgba(211, 117, 0, 0.85)', size: 'small' },
      { name: 'Picture', setter: setPictureExpand, usestate: pictureExpand, color: 'rgba(85, 50, 148, 0.85)', size: 'large' },
      { name: 'Mail', setter: setMailExpand, usestate: MailExpand, color: 'rgba(178, 26, 77, 0.85)', size: 'small' },
      { name: 'Nft', setter: setNftExpand, usestate: NftExpand, color: 'rgba(142, 29, 126, 0.85)', size: 'small' },
      { name: 'Note', setter: setNoteExpand, usestate: NoteExpand, color: 'rgba(114, 81, 54, 0.85)', size: 'small' },
      { name: 'AiAgent', setter: setOpenProjectExpand, usestate: openProjectExpand, color: 'rgba(82, 117, 132, 0.85)', size: 'small' },
      { name: '3dObject', setter: setOpenProjectExpand, usestate: openProjectExpand, color: 'rgba(0, 159, 186, 0.85)', size: 'small' },
      { name: 'Fortune', setter: setOpenProjectExpand, usestate: openProjectExpand, color: 'rgba(224, 88, 43, 0.85)', size: 'small' },
      { name: 'Winamp', setter: setWinampExpand, usestate: WinampExpand, color: 'rgba(105, 136, 145, 0.85)', size: 'small' },
      { name: 'ResumeFile', setter: setResumeFileExpand, usestate: ResumeFileExpand, color: 'rgba(133, 165, 67, 0.85)', size: 'small' },
      { name: 'MineSweeper', setter: setMineSweeperExpand, usestate: MineSweeperExpand, color: 'rgba(187, 51, 48, 0.85)', size: 'small' },
      { name: 'MSN', setter: setMSNExpand, usestate: MSNExpand, color: 'rgba(52, 70, 143, 0.85)', size: 'small' },
      { name: 'Internet', setter: setOpenProjectExpand, usestate: openProjectExpand, color: 'rgba(0, 159, 186, 0.85)', size: 'small' },
      { name: 'Settings', setter: setBgSettingExpand, usestate: BgSettingExpand, color: 'rgba(140, 140, 140, 0.85)', size: 'small' },
      { name: 'Run', setter: setRunExpand, usestate: RunExpand, color: 'rgba(86, 114, 122, 0.85)', size: 'small' },
      { name: 'MyComputer', setter: setMyComputerExpand, usestate: MyComputerExpand, color: 'rgba(31, 122, 206, 0.85)', size: 'small' },
      { name: 'Patch', setter: setPatchExpand, usestate: PatchExpand, color: 'rgba(86, 114, 122, 0.85)', size: 'small' },
      { name: 'Photo', setter: setPhotoOpenExpand, usestate: photoOpenExpand, color: 'rgba(0, 120, 93, 0.85)', size: 'small' },
      { name: 'RecycleBin', setter: setBinExpand, usestate: BinExpand, color: 'rgba(64, 135, 66, 0.85)', size: 'small' },
      { name: 'Paint', setter: setPaintExpand, usestate: PaintExpand, color: 'rgba(193, 178, 46, 0.85)', size: 'small' },
      { name: 'Utility', setter: setUtilityExpand, usestate: UtilityExpand, color: 'rgba(116, 85, 54, 0.85)', size: 'small' },
      { name: 'TaskManager', setter: setTaskManagerExpand, usestate: TaskManagerExpand, color: 'rgba(218, 160, 109, 0.85)', size: 'small' },
      { name: 'Store', setter: setStoreExpand, usestate: StoreExpand, color: 'rgba(132, 140, 207, 0.85)', size: 'small' },
      { name: 'Bitcoin', setter: setBtcShow, usestate: btcShow, color: 'rgba(132, 140, 207, 0.85)', size: 'small' },
      
      // Add user folders dynamically with individual state management
      ...userCreatedFolders.map(folder => ({
        name: folder.name,
        setter: (newState) => {
          setUserCreatedFolder(prev => {
            const updated = prev.map(f => 
              f.id === folder.id 
                ? { ...f, ...newState }
                : f
            );
            localStorage.setItem("userFolders", JSON.stringify(updated));
            return updated;
          });
        },
        usestate: folder,
        color: folder.color || 'rgba(255, 206, 84, 0.85)',
        size: 'small',
        type: 'userCreatedFolder'
      }))
    ];
  }

  /**
   * Find window state by name
   * @param {string} name - Window name
   * @param {Array} objectState - Array from getObjectState()
   * @returns {Object|null} Window state object or null
   */
  static findWindowState(name, objectState) {
    const lowerCaseName = name.toLowerCase().split(' ').join('');
    return objectState.find(item => {
      const itemName = item.name.toLowerCase().split(' ').join('');
      return itemName === lowerCaseName;
    }) || null;
  }

  /**
   * Check if window exists in registry
   * @param {string} name - Window name
   * @returns {boolean} True if window exists
   */
  static windowExists(name) {
    return getAppConfig(name) !== null;
  }
}

