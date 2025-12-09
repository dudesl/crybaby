import React, { useState, useEffect, useRef, } from 'react'
import UserContext from './Context'
import { useSettings } from './core/hooks/useSettings';
import { useChat } from './core/hooks/useChat';
import { useSystem } from './core/hooks/useSystem';
import { useDesktopState } from './core/desktop/useDesktopState';
import { useWindows } from './core/hooks/useWindows';
import { useDesktop } from './core/hooks/useDesktop';
import Footer from './components/Footer';
import Store from './components/Store';
import Dragdrop from './components/desktop/Dragdrop';
import MyBioFolder from './components/MyBioFolder';
import MyComputer from './components/MyComputer';
import ResumeFolder from './components/ResumeFolder';
import ProjectFolder from './components/ProjectFolder';
import MailFolder from './components/MailFolder';
import WebampPlayer from './components/WinampPlayer';
import ResumeFile from './components/ResumeFile';
import Shutdown from './components/system/Shutdown/Shutdown';
import MineSweeper from './components/MineSweeper'
import MsnFolder from './components/MsnFolder';
import iconInfo from './icon.json'
import Login from './components/system/Login/Login';
import OpenProject from './components/OpenProject';
import WindowsShutdown from './components/WindowsShutdown';
import BgSetting from './components/BgSetting';
import Run from './components/Run';
import Notification from './components/system/Notification/Notification';
import BTC from './components/BTC';
import EmptyFolder from './components/EmptyFolder';
import ErrorBtn from './components/ErrorBtn';
import ContextMenu from './components/system/ContextMenu/ContextMenu';
import axios from 'axios';
import loadingSpin from './assets/loading.gif'
import NewsApp from './components/NewsApp'
import SpinningCat from './components/SpinningCat';
import Patch from './components/Patch';
import WindowsDragLogin from './components/WindowsDragLogin';
import TaskManager from './components/TaskManager';
import Window from './components/ui/Window/Window';
import PoemContent from './apps/poem/PoemContent';
import { useWindowManager } from './core/window-manager/useWindowManager';
import { WindowStateManager } from './core/window-manager/windowStateManager';
import { windowHelpers } from './core/window-manager/windowHelpers';
import file4 from './assets/file4.png';
import { StyleHide, imageMapping,
  handleDoubleClickEnterLink,handleDoubleTapEnterMobile,
  handleDoubleClickiframe, handleDoubleTapiframeMobile,
  iconContainerSize, iconImgSize, iconTextSize,
  handleDoubleClickPhotoOpen,
} from './utils/functions/appFunctions';


function App() {
  // Initialize hooks
  const settingsHook = useSettings();
  const chatHook = useChat();
  const systemHook = useSystem();
  const desktopStateHook = useDesktopState();
  
  // Extract values from hooks
  const {
    localBg, setLocalBg,
    localEffect, setLocalEffect,
    bgRotation, setBgRotation,
    backgroundImageUrl, setBackgroundImageUrl,
    tileBG, setTileBG,
    tileScreen, setTileScreen,
    themeDragBar, setThemeDragBar,
    iconScreenSize, setIconScreenSize,
    iconSize, setIconSize,
    weather, setWeather,
    city, setCity,
    Cel, setCel,
  } = settingsHook;

  const {
    websocketConnection, setWebsocketConnection,
    onlineUser,
    chatData, setChatData,
    loadedMessages, setLoadedMessages,
    chatValue, setChatValue,
    userNameValue, setUserNameValue,
    KeyChatSession, setKeyChatSession,
    sendDisable, setSendDisable,
    chatDown,
    ringMsn, setRingMsn,
    allowNoti, setAllowNoti,
    newMessage, setNewMessage,
    notiOn, setNotiOn,
    clearNotiTimeOut, setClearNotiTimeOut,
    endOfMessagesRef,
    connectWebSocket,
    getChat,
    createChat,
    ringMsnOff,
  } = chatHook;

  const {
    login, setLogin,
    loading, setLoading,
    windowsShutDownAnimation, setWindowsShutDownAnimation,
    shutdownWindow, setShutdownWindow,
    detectMouse, setDetectMouse,
    isTouchDevice, setIsTouchDevice,
    startActive, setStartActive,
    time, setTime,
    regErrorPopUp, setRegErrorPopUp,
    regErrorPopUpVal, setRegErrorPopUpVal,
    ErrorPopup, setErrorPopup,
    newsPopup, setNewsPopup,
    runCatVideo, setRunCatVideo,
    chatBotActive, setChatBotActive,
    clippyUsername, setClippyUsername,
    clippySong, setClippySong,
    clippySendemail, setClippySendemail,
    clippyThanks, setClippyThanks,
    clippyTouched, setClippyTouched,
    randomClippyPopup, setRandomClippyPopup,
    clippyIndex, setClippyIndex,
    showClippy, setShowClippy,
    ClearTOdonttouch,
    ClearTOSongfunction,
    ClearTOclippySendemailfunction,
    ClearTOclippyThanksYouFunction,
    ClearTOclippyUsernameFunction,
    firstTimoutShowclippy,
    RandomTimeoutShowClippy,
    SecondRandomTimeoutShowClippy,
  } = systemHook;

  const {
    desktopIcon, setDesktopIcon,
    UserCreatedFolder, setUserCreatedFolder,
    UserCreatedFolderRef,
    itemIsBeingDeleted, setItemIsBeingDeleted,
    itemBeingSelected, setItemBeingSelected,
    currentRightClickFolder, setCurrentRightClickFolder,
    inFolder, setInFolder,
    refresh, setRefresh,
    key, setKey,
    sortedIcon, setSortedIcon,
    sortIconTrigger, setSortIconTrigger,
    deleteIcon, setDeleteIcon,
    dragging, setDragging,
    draggedIcon, setDraggedIcon,
    dropTargetFolder, setDropTargetFolder,
    DesktopRef,
    ProjectFolderRef,
    ResumeFolderRef,
    BinRef,
    DiskRef,
    PictureRef,
    UtilityRef,
    refBeingClicked,
    undo, setUndo,
    selectedFolder, setSelectedFolder,
    currentFolder, setCurrentFolder,
    rightClickBin, setRightClickBin,
    iconBeingRightClicked, setIconBeingRightClicked,
    rightClickIcon, setRightClickIcon,
    rightClickDefault, setRightClickDefault,
    rightClickPosition, setRightClickPosition,
    timerRef,
    tap, setTap,
    lastTapTime, setLastTapTime,
    currentPhoto, setCurrentPhoto,
    allPicture,
    sortDesktopIcons,
  } = desktopStateHook;

  // Local states that haven't been moved yet
  const [installIcon, setInstallIcon] = useState(0)
  const [showChart, setShowChart] = useState(false)
  const [keyRef, setKeyRef] = useState(0)
  // socket ref removed - chatService handles WebSocket connection
  const [runItemBox, setRunItemBox] = useState(false)
  const [RunInputVal, setRunInputVal] = useState('')
  const [resumeStartBar, setResumejectStartBar] = useState(false)
  const [projectStartBar, setProjectStartBar] = useState(false)
  const [calenderToggle, setCalenderToggle] = useState(false)
  const [reMountRun, setReMountRun] = useState(0)
  const [projectUrl, setProjectUrl] = useState('')
  const maxZindexRef = useRef(2);
  const [binRestoreArr, setBinRestoreArr] = useState(() => {
    const getRestoreArr = localStorage.getItem('restoreArray');
    return getRestoreArr ? JSON.parse(getRestoreArr) : [];
  });
  const [MybioExpand, setMybioExpand] = useState(
  {
    expand: false, // fullscreen
    show: false, // show folder when double clicked
    hide: false, // hide folder to the tap
    focusItem: true, // decide if item is being clicked on or not
    x: 0, y: 0, // position before fullscreen
  });
  const [ResumeExpand, setResumeExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [ProjectExpand, setProjectExpand] = useState(
  {
    expand: false, show: false, hide: false, focusItem: true,  // focusItem is window, item_1focus - 5 is the icon
    x: 0, y: 0, zIndex: 1,});

  const [MailExpand, setMailExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [NftExpand, setNftExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [NoteExpand, setNoteExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [TypeExpand, setTypeExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [WinampExpand, setWinampExpand] = useState(
  {focus: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [ResumeFileExpand, setResumeFileExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [openProjectExpand, setOpenProjectExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [MyComputerExpand, setMyComputerExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [pictureExpand, setPictureExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [photoOpenExpand, setPhotoOpenExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  // desktopIcon and setDesktopIcon are now from desktopStateHook

  const [MineSweeperExpand, setMineSweeperExpand] = useState(
  {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [MSNExpand, setMSNExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [BgSettingExpand, setBgSettingExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [RunExpand, setRunExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [BinExpand, setBinExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [PaintExpand, setPaintExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [UtilityExpand, setUtilityExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [PatchExpand, setPatchExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [TaskManagerExpand, setTaskManagerExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  const [StoreExpand, setStoreExpand] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});
  
  const [btcShow, setBtcShow] = useState(
    {expand: false, show: false, hide: false, focusItem: true, x: 0, y: 0, zIndex: 1,});

  // windowManager, UserCreatedFolder, UserCreatedFolderRef, and allPicture are now from hooks

  // Prepare window states object for hooks
  const windowStates = {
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
  };

  // Initialize window and desktop hooks
  const windowsHook = useWindows(windowStates, desktopStateHook.UserCreatedFolder, maxZindexRef);
  const desktopHook = useDesktop(windowStates, desktopStateHook.allPicture);

  const textError = ( // error message
      <>
          Cannot find the file '{RunInputVal || regErrorPopUpVal}' (or one of its component). 
          Make sure the path and filename are correct and that all required 
          libraries are available.
      </>
  ) 
  
  function projectname() { // project name 
      if(projectUrl.length < 1) return;

      const projectlinkletter = projectUrl.slice(8).split('.')[0];

      return projectlinkletter[0].toUpperCase() + projectlinkletter.slice(1);
  }

  // Define all state setter functions and corresponding clear functions in an array
  const allSetters = [setClippyThanks, setClippySendemail, setClippySong, setClippyUsername];
  const allClears = [ClearTOclippyThanksYouFunction, ClearTOclippySendemailfunction, ClearTOSongfunction, ClearTOclippyUsernameFunction];

  useEffect(() => { // force user to update version by clearing their local storage!
    setTimeout(() => {
      handleShow('Patch');
    }, 2500);
    
    if(!desktopIcon.find(icon => icon.name === 'Store')) {
      localStorage.clear();
      location.reload();
    }
  },[])


useEffect(() => {
  const handleRightClick = (e) => {
    e.preventDefault();

  if(tileScreen) {
    return;
  }
  
    const iconRect = refBeingClicked.current?.getBoundingClientRect();
    setRightClickPosition({ x: e.clientX, y: e.clientY });

    const isIconRef =
      e.clientX > iconRect?.left &&
      e.clientX < iconRect?.right &&
      e.clientY > iconRect?.top &&
      e.clientY < iconRect?.bottom;

    if (!isIconRef) {
      setRightClickBin(false);
      setRightClickIcon(false);
    }

    setRightClickDefault(true);
  };

  document.addEventListener("contextmenu", handleRightClick);

  return () => {
    document.removeEventListener("contextmenu", handleRightClick);
  };
}, [tileScreen]);


  useEffect(() => {
    const handleTouchStart = (e) => {

      if(tileScreen) {
      return;
      }

      if (dragging) return; // Prevent duplicate triggers

      timerRef.current = setTimeout(() => {
        setRightClickPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
        setRightClickDefault(true);
      }, 800); // 800ms long press threshold
    };

    const handleTouchEnd = () => {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    };

    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("touchmove", handleTouchEnd); // Cancel if moved
    document.addEventListener("touchcancel", handleTouchEnd);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchmove", handleTouchEnd);
      document.removeEventListener("touchcancel", handleTouchEnd);
    };
  }, [tileScreen]);


  function handleMobileLongPress(e, icon) { // long press icon on mobile
    if(dragging) return;
    timerRef.current = setTimeout(() => {  
      setRightClickPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setRightClickBin(false)
      setRightClickIcon(true);
      setIconBeingRightClicked(icon);
      setRightClickDefault(true);
      
    }, 800)
  }

  function handleMobileLongPressBin(e, icon) { // long press icon on mobile
    if(dragging) return;
    timerRef.current = setTimeout(() => {  
      setRightClickPosition({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setRightClickIcon(false);
      setRightClickBin(true)
      setIconBeingRightClicked(icon);
      setRightClickDefault(true);
    }, 800)
  }




  
  useEffect(() => {
    const handleInteraction = (e) => {
      if (e.button === 0 && !document.querySelector(".window_rightclick_container")?.contains(e.target)) { 
        setRightClickDefault(false);
        setRightClickIcon(false)
        setRightClickBin(false)
        setIconBeingRightClicked({})
      }
    };
  
    const handleInteractionMobile = (e) => {
      if (rightClickDefault && !document.querySelector(".window_rightclick_container")?.contains(e.target)) {
        setRightClickDefault(false);
        setRightClickIcon(false)
        setRightClickBin(false)
        setIconBeingRightClicked({})
      }
    };
  
    document.addEventListener("mousedown", handleInteraction);
    document.addEventListener("touchstart", handleInteractionMobile);
  
    return () => {
      document.removeEventListener("mousedown", handleInteraction);
      document.removeEventListener("touchstart", handleInteractionMobile);
    };
  }, [rightClickDefault]);
  



    // WebSocket connection logic is now in chatHook
    useEffect(() => {
      setLoading(true);
      // connectWebSocket(); // Use chatHook.connectWebSocket() if needed
      setLoading(false);
    }, []);


    // WebSocket visibility handling can be moved to chatHook if needed





  useEffect(() => { // noti
    if(allowNoti){

      if (chatData.length) {
        endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
      }

      if(!MSNExpand.show || MSNExpand.hide) {
        setNotiOn(false);
        setTimeout(() => {
            clearTimeout(clearNotiTimeOut)
            setNotiOn(true);
            setNewMessage({ type: 'msn'});  // Notification message
        }, 100);
      }
    }
      
  },[chatData])


useEffect(() => { // touch support device === true
  windowsHook.iconFocusIcon('', desktopStateHook.desktopIcon, setDesktopIcon) // make icon focus goes false

  const htmlElement = document.documentElement; //check if user is in frontend
  htmlElement.addEventListener('mouseenter', handleMouseSeen);

  const onTouchStartSupported = 'ontouchstart' in document.documentElement;
  setIsTouchDevice(onTouchStartSupported);

  document.addEventListener('gesturestart', function (e) { // prevent zooming on mobile
    e.preventDefault();
  });

  function handleKeyPress(event){ // hitting windows button activates start menu
    if (event.keyCode === 91 || event.keyCode === 92 || event.keyCode === 93) {
        setStartActive(prev => !prev)
    }
  }
  document.addEventListener('keydown', handleKeyPress);
  return () => {
      document.removeEventListener('keydown', handleKeyPress);
      htmlElement.removeEventListener('mouseenter', handleMouseSeen);
  };

}, []);


const handleOnDrag = (name, ref, type) => () => {
  setDragging(true)
  const iconRef = ref
  if (iconRef && ResumeFolderRef.current && ProjectFolderRef.current) {
    const BinRect = BinRef.current.getBoundingClientRect();
    const iconRect = iconRef.getBoundingClientRect();
    const resumeFolderRect = ResumeFolderRef.current.getBoundingClientRect();
    const projectFolderRect = ProjectFolderRef.current.getBoundingClientRect();
    const desktopRect = DesktopRef.current.getBoundingClientRect();
    const diskRect = DiskRef.current.getBoundingClientRect();
    const PictureRect = PictureRef.current.getBoundingClientRect();
    const UtilityRect = UtilityRef.current.getBoundingClientRect();
  

    const offset = 55;

    if(name === 'MyComputer' || name === 'RecycleBin') return; // prevent MyComputer from being dragged into folder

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
          if (name === UserCreatedFolder[i].name) continue; // avoid self-drop
          setDropTargetFolder(UserCreatedFolder[i].name);
          return; // stop once matched
        }
      }
}
    // utility
    if (
      iconRect.left < UtilityRect.right - offset &&
      iconRect.right > UtilityRect.left + offset &&
      iconRect.top < UtilityRect.bottom - offset &&
      iconRect.bottom > UtilityRect.top + offset
    ) {
      if(name === 'Utility') return;
      setDropTargetFolder('Utility');
    }

    else if (
      iconRect.left < BinRect.right - offset &&
      iconRect.right > BinRect.left + offset &&
      iconRect.top < BinRect.bottom - offset &&
      iconRect.bottom > BinRect.top + offset
    ) {
      if(name === 'RecycleBin') return;
      setDropTargetFolder('RecycleBin');
    }
    
    // Check for intersection with the Picture folder
    else if (
      iconRect.left < PictureRect.right - offset &&
      iconRect.right > PictureRect.left + offset &&
      iconRect.top < PictureRect.bottom - offset &&
      iconRect.bottom > PictureRect.top + offset
    ) {
      if(name === 'Picture') return;
      setDropTargetFolder('Picture');
    }
    
    // Check for intersection with the Resume folder
    else if (
      iconRect.left < resumeFolderRect.right - offset &&
      iconRect.right > resumeFolderRect.left + offset &&
      iconRect.top < resumeFolderRect.bottom - offset &&
      iconRect.bottom > resumeFolderRect.top + offset
    ) {
      if(name === 'Resume') return;
      setDropTargetFolder('Resume');
    }
    // Check for intersection with the Project folder
    else if (
      iconRect.left < projectFolderRect.right - offset &&
      iconRect.right > projectFolderRect.left + offset &&
      iconRect.top < projectFolderRect.bottom - offset &&
      iconRect.bottom > projectFolderRect.top + offset
    ) {
      if(name === 'Project') return;
      setDropTargetFolder('Project');
    }
    // Check for intersection with the Disk 
    else if (
      iconRect.left < diskRect.right - offset &&
      iconRect.right > diskRect.left + offset &&
      iconRect.top < diskRect.bottom - offset &&
      iconRect.bottom > diskRect.top + offset
    ) { 
      // check within MyComputer
      if (name === 'MyComputer') return;
      // add new folder in this array
      const validFolders = ['DiskC', 'DiskD', 'Resume', 'Project', 'Picture', 'RecycleBin', 'Utility', ...UserCreatedFolder.map(item => item.name)];
      if (validFolders.includes(currentFolder)) {
        setDropTargetFolder(currentFolder);
      }
    }
    else if (
      iconRect.left < desktopRect.right &&
      iconRect.right > desktopRect.left &&
      iconRect.top < desktopRect.bottom &&
      iconRect.bottom > desktopRect.top
    ) {
      setDropTargetFolder('Desktop');
    }
    // Default case if not intersecting with any folder
    else {
      setDropTargetFolder('Desktop');
    }
  }
};

function handleShowInfolder(name, type) { //important handleshow for in folder

  setRightClickDefault(false);

  //  const lowerCaseName = name.toLowerCase().split(' ').join('');

    if (name === 'Hard Disk (C:)') {
      setCurrentFolder('DiskC')
      setSelectedFolder({label: 'Hard Disk (C:)', img: imageMapping(name)})
      setUndo(prev => [...prev, 'DiskC'])
      return;
    }
  
    if (name === 'Hard Disk (D:)') {
      setCurrentFolder('DiskD')
      setSelectedFolder({label: 'Hard Disk (D:)', img: imageMapping(name)})
      setUndo(prev => [...prev, 'DiskD'])
      return;
    }

    if (name === 'Resume') {
      setCurrentFolder('Resume')
      setSelectedFolder({label: 'Resume', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Resume'])
      return;
    }

    if (name === 'Project') {
      setCurrentFolder('Project')
      setSelectedFolder({label: 'Project', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Project'])
      return;
    }

    if (name === 'Picture') {
      setCurrentFolder('Picture')
      setSelectedFolder({label: 'Picture', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Picture'])
      return;
    }

    if (name === 'Utility') {
      setCurrentFolder('Utility')
      setSelectedFolder({label: 'Utility', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Utility'])
      return;
    } 
    

    if(type === 'folder') {
      setCurrentFolder(name)
      setSelectedFolder({label: name, img: imageMapping('Project')})
      setUndo(prev => [...prev, name])
      return;
    }

    handleShow(name)
}

function handleShowInfolderMobile(name, type) { //important handleshow for in folder

  setRightClickDefault(false);

  const now = Date.now()
  

  if (now - lastTapTime < 300) {

    if (name === 'Hard Disk (C:)') {
      setTimeout(() => { // set time out for dom to be able to remove and prevent ghost touch
        setCurrentFolder('DiskC')
      }, 100);
      setSelectedFolder({label: 'Hard Disk (C:)', img: imageMapping(name)})
      setUndo(prev => [...prev, 'DiskC'])
      return;
    }
  
    if (name === 'Hard Disk (D:)') {
      setTimeout(() => {
        setCurrentFolder('DiskD') 
      }, 100);
      setSelectedFolder({label: 'Hard Disk (D:)', img: imageMapping(name)})
      setUndo(prev => [...prev, 'DiskD'])
      return;
    }

    if (name === 'Resume') {
      setTimeout(() => {
        setCurrentFolder('Resume')
      }, 100);
      setSelectedFolder({label: 'Hard Disk (D:)', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Resume'])
      return;
    }

    if (name === 'Resume') {
      setTimeout(() => {
        setCurrentFolder('Resume')
      }, 100);
      setSelectedFolder({label: 'Resume', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Resume'])
      return;
    }

    if (name === 'Project') {
      setTimeout(() => {
        setCurrentFolder('Project')
      }, 100);
      setSelectedFolder({label: 'Project', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Project'])
      return;
    }

    if (name === 'Picture') {
      setTimeout(() => {
        setCurrentFolder('Picture')
      }, 100);
      setSelectedFolder({label: 'Picture', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Picture'])
      return;
    }

    if (name === 'Utility') {
      setTimeout(() => {
        setCurrentFolder('Utility')
      }, 100);
      setSelectedFolder({label: 'Utility', img: imageMapping(name)})
      setUndo(prev => [...prev, 'Utility'])
      return;
    }

    if(type === 'folder') {
      setTimeout(() => {
        setCurrentFolder(name)
      }, 100);
      setSelectedFolder({label: name, img: imageMapping('Project')})
      setUndo(prev => [...prev, name])
      return;
    }

    handleShowMobile(name)

  }
  setLastTapTime(now)
}


  const contextValue = {
    itemIsBeingDeleted, setItemIsBeingDeleted,
    itemBeingSelected, setItemBeingSelected,
    installIcon, setInstallIcon,
    StoreExpand, setStoreExpand,
    deletepermanently,
    currentRightClickFolder, setCurrentRightClickFolder,
    ringMsnOff: handleRingMsnOff,
    ringMsn, setRingMsn,
    showChart, setShowChart,
    setRegErrorPopUp, setRegErrorPopUpVal,
    keyRef, setKeyRef,
    UserCreatedFolder, setUserCreatedFolder,
    TaskManagerExpand, setTaskManagerExpand,
    localEffect, setLocalEffect,
    localBg, setLocalBg,
    connectWebSocket,
    websocketConnection, setWebsocketConnection,
    city, setCity,
    Cel, setCel,
    weather, setWeather,
    bgRotation, setBgRotation,
    backgroundImageUrl, setBackgroundImageUrl,
    tileBG, setTileBG,
    tileScreen, setTileScreen,
    chatBotActive, setChatBotActive,
    PatchExpand, setPatchExpand,
    runCatVideo, setRunCatVideo,
    newsPopup, setNewsPopup,
    onlineUser,
    UtilityRef,
    PaintExpand, setPaintExpand,
    sortedIcon, setSortedIcon,
    sortIconTrigger, setSortIconTrigger,
    maxZindexRef,
    deleteIcon, setDeleteIcon,
    handleMobileLongPressBin,
    refBeingClicked,
    binRestoreArr, setBinRestoreArr,
    rightClickBin, setRightClickBin,
    inFolder, setInFolder,
    handleShowInfolderMobile, handleShowInfolder,
    handleMobileLongPress,
    iconBeingRightClicked, setIconBeingRightClicked,
    rightClickIcon, setRightClickIcon, 
    BinRef,
    BinExpand, setBinExpand,
    refresh, setRefresh,
    timerRef,
    rightClickDefault, setRightClickDefault,
    rightClickPosition, setRightClickPosition,
    loadedMessages, setLoadedMessages,
    currentPhoto, setCurrentPhoto,
    textError,
    runItemBox, setRunItemBox,
    RunInputVal, setRunInputVal,
    undo, setUndo,
    selectedFolder, setSelectedFolder,
    currentFolder, setCurrentFolder,
    MyComputerExpand, setMyComputerExpand,
    btcShow, setBtcShow,
    projectStartBar, setProjectStartBar,
    resumeStartBar, setResumejectStartBar,
    calenderToggle, setCalenderToggle,
    iconContainerSize, iconImgSize, iconTextSize,
    iconScreenSize, setIconScreenSize,
    iconSize, setIconSize,
    clearNotiTimeOut, setClearNotiTimeOut,
    newMessage, setNewMessage,
    notiOn, setNotiOn,
    chatDown,
    handleDragStop,
    key, setKey,
    dragging, setDragging,
    handleOnDrag,
    DesktopRef,
    ProjectFolderRef,
    ResumeFolderRef,
    DiskRef,
    handleDrop,
    dropTargetFolder, setDropTargetFolder,
    draggedIcon, setDraggedIcon,
    startActive, setStartActive,
    time, setTime,
    desktopIcon, setDesktopIcon,
    MybioExpand, setMybioExpand,
    tap, setTap,
    imageMapping,
    lastTapTime, setLastTapTime,
    ResumeExpand, setResumeExpand,
    handleShow, handleShowMobile,
    StyleHide,
    isTouchDevice, setIsTouchDevice,
    ProjectExpand, setProjectExpand,
    MailExpand, setMailExpand,
    NftExpand, setNftExpand,
    NoteExpand, setNoteExpand,
    TypeExpand, setTypeExpand,
    handleDoubleTapEnterMobile,
    handleDoubleClickEnterLink,
    handleDoubleClickiframe,
    handleDoubleTapiframeMobile,
    WinampExpand, setWinampExpand,
    showClippy, setShowClippy,
    clippyIndex, setClippyIndex,
    randomClippyPopup, setRandomClippyPopup,
    clippyTouched, setClippyTouched,
    clippyThanks, setClippyThanks,
    clippySendemail, setClippySendemail,
    clippyThanksYouFunction,
    clippySendemailfunction,
    RandomTimeoutShowClippy,
    firstTimoutShowclippy,
    SecondRandomTimeoutShowClippy,
    ClearTOclippySendemailfunction,
    ClearTOclippyThanksYouFunction,
    ResumeFileExpand, setResumeFileExpand,
    clippySong, setClippySong,
    clippySongFunction,
    ClearTOSongfunction,
    ClearTOdonttouch,
    handleSetFocusItemTrue: windowsHook.handleSetFocusItemTrue,
    inlineStyleExpand: windowsHook.inlineStyleExpand,
    inlineStyle: windowsHook.inlineStyle,
    iconFocusIcon: windowsHook.iconFocusIcon,
    deleteTap: windowsHook.deleteTap,
    ObjectState: windowsHook.ObjectState,
    shutdownWindow, setShutdownWindow,
    MineSweeperExpand, setMineSweeperExpand,
    MSNExpand, setMSNExpand,
    chatData, setChatData,
    chatValue, setChatValue,
    createChat: handleCreateChat,
    userNameValue, setUserNameValue,
    endOfMessagesRef,
    clippyUsername, setClippyUsername,
    ClearTOclippyUsernameFunction,
    sendDisable, setSendDisable,
    login, setLogin,
    openProjectExpand, setOpenProjectExpand,
    projectUrl, setProjectUrl,
    projectname,
    windowsShutDownAnimation, setWindowsShutDownAnimation,
    BgSettingExpand, setBgSettingExpand,
    themeDragBar, setThemeDragBar,
    RunExpand, setRunExpand,
    reMountRun, setReMountRun,
    ErrorPopup, setErrorPopup,
    remountRunPosition,
    windowManager: windowsHook.windowManager,
  }


  // show login page
  if(login) {
    if(!login) {
      setLoading(true)
    }
    return(
      <UserContext.Provider value={contextValue}>
        <Login/>
        <WindowsDragLogin/>
      </UserContext.Provider>
    )
  }

  if(windowsShutDownAnimation) {
    return(
      <UserContext.Provider value={contextValue}>
        <WindowsShutdown/>
      </UserContext.Provider>
    )
  }

  if(loading && !login) {
    const localThemeBg = localStorage.getItem('theme') || '#098684'; 

    return(
      <div 
      style={{
        width: '100%',
        height: '100svh',
        background: localThemeBg
      }}>
        <img src={loadingSpin} alt="loading" 
          style={{
            width: '30px',
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>
    )
  }

  // // show login page
  // if(tileScreen ) {
  //   return(
  //     <UserContext.Provider value={contextValue}>
  //       <WindowsDragLogin/>
  //     </UserContext.Provider>
  //   )
  // }

  return (
    <>
      <UserContext.Provider value={contextValue}>
      <WindowsDragLogin/>
      {regErrorPopUp && (
        <ErrorBtn
            themeDragBar={themeDragBar}
            stateVal={regErrorPopUpVal}
            setStateVal={setRegErrorPopUp}
            text={textError}
            runOpenFuction={() => null}
        />  
    )}

        {UserCreatedFolder.length > 0 && UserCreatedFolder.map((folder, index) => (
          <EmptyFolder
            key={folder.id}
            state={folder} 
            setState={(newState) => {
              setUserCreatedFolder(prev => {
                const updated = prev.map(f => 
                  f.id === folder.id 
                    ? { ...f, ...newState }
                    : f
                );
                localStorage.setItem("userFolders", JSON.stringify(updated));
                return updated;
              });
            }}
            folderName={folder.name}
            userCreatedFolderMode={true}
            type='folder'
            refState={UserCreatedFolderRef.current[index]}
          />
        ))}



        <EmptyFolder
          state={PaintExpand} 
          setState={setPaintExpand}
          folderName='Paint'
          paintMode={true}
        />

        <EmptyFolder
          state={pictureExpand} 
          setState={setPictureExpand}
          refState={PictureRef}
          folderName='Picture'
        />

        <EmptyFolder
          state={BinExpand} 
          setState={setBinExpand}
          refState={BinRef}
          folderName='RecycleBin'
        />

        <EmptyFolder
          state={UtilityExpand} 
          setState={setUtilityExpand}
          refState={UtilityRef}
          folderName='Utility'
        />

        <EmptyFolder
          state={photoOpenExpand} 
          setState={setPhotoOpenExpand}
          folderName='Photo'
          photoMode={true}
        />
        <Store/>
        <TaskManager/>
        <Patch/>
        <SpinningCat/>
        <NewsApp/>
        <ContextMenu/>
        <Notification/>
        <Shutdown/>
        <MyComputer/>
        <MyBioFolder/>
        <ResumeFolder/>
        <ProjectFolder/>
        <MailFolder/>
        <ResumeFile/>
        <WebampPlayer/>
        <MineSweeper/>
        <MsnFolder/>
        <OpenProject/>
        <BgSetting/>
        <Run/>
        <BTC/>
        {/* Managed Windows */}
        {windowsHook.windowManager.windows.map(win => (
          <Window
            key={win.id}
            {...win}
            onClose={() => windowsHook.deleteTap(win.id, desktopStateHook.tap, desktopStateHook.setTap)}
            onMinimize={() => windowsHook.windowManager.toggleMinimize(win.id)}
            onMaximize={() => windowsHook.windowManager.toggleMaximize(win.id)}
            onFocus={() => windowsHook.windowManager.focusWindow(win.id)}
            onDragStop={(id, data) => windowsHook.windowManager.updateWindowPos(id, { x: data.x, y: data.y })}
            isFocused={win.zIndex === Math.max(...windowsHook.windowManager.windows.map(w => w.zIndex))}
          >
            {win.component === 'PoemContent' && <PoemContent {...win.props} />}
          </Window>
        ))}
        <Dragdrop/>
        <Footer/>
      </UserContext.Provider>
    </>
  )
  
//   function deletepermanently(deleteName) { // move to void folder
//   const droppedIcon = desktopIcon.find(icon => icon.name === deleteName);
//   if (droppedIcon) { 
//     setDesktopIcon(prevIcons => {
      
//       const updatedIcons = prevIcons.map(icon => 
//         icon.name === droppedIcon.name 
//           ? {...icon, folderId: 'Void'} 
//           : icon
//       );
      
//       setKey(prev => prev + 1);
//       localStorage.setItem('icons', JSON.stringify([...updatedIcons]));
//       return [...updatedIcons];
//     });
//   }
//   setDeleteIcon(prev => prev + 1)
//   setBinRestoreArr(prev => {
//     const newBinArr = prev.filter(icon => icon.name !== deleteName);
//     localStorage.setItem('restoreArray', JSON.stringify(newBinArr));
//     return newBinArr;
//   });
//   const findUserCreatedFolder = UserCreatedFolder.find(
//     icon => icon.name === deleteName
//   );

//   if (findUserCreatedFolder) {
//     const updatedFolders = UserCreatedFolder.filter(
//       folder => folder.name !== findUserCreatedFolder.name
//     );

//     setUserCreatedFolder(updatedFolders);
//     localStorage.setItem("userFolders", JSON.stringify(updatedFolders));
//   }

//   refBeingClicked.current = null;
// }

  function deletepermanently(deleteName) { // delete from desktopIcon
    if(deleteName === 'Store') return;
    
    setItemIsBeingDeleted(deleteName)
    console.log(deleteName)
    deleteTap(deleteName)
    const droppedIcon = desktopIcon.find(icon => icon.name === deleteName);
    if (droppedIcon) { 
      setDesktopIcon(prevIcons => {
        const updatedIcons = prevIcons.filter(icon => icon.name !== droppedIcon.name);
        setKey(prev => prev + 1); // make folder icon by re-mount
        localStorage.setItem('icons', JSON.stringify([...updatedIcons]));
        return [...updatedIcons];
      });
    }
    setDeleteIcon(prev => prev + 1) // important link to useEffect
    setBinRestoreArr(prev => {
          const newBinArr = prev.filter(icon => icon.name !== deleteName);
          localStorage.setItem('restoreArray', JSON.stringify(newBinArr)); // Update localStorage
          return newBinArr;
        });
    const findUserCreatedFolder = UserCreatedFolder.find(
        icon => icon.name === deleteName
      );

      if (findUserCreatedFolder) {
        const updatedFolders = UserCreatedFolder.filter(
          folder => folder.name !== findUserCreatedFolder.name
        );

        

        setUserCreatedFolder(updatedFolders);
        localStorage.setItem("userFolders", JSON.stringify(updatedFolders));

        
    }

    
    refBeingClicked.current = null;
   
  }

  // sortDesktopIcons is now from desktopStateHook



function handleDragStop(data, iconName, ref) {
  // Capture the actual viewport position of the dragged icon
  const iconElement = ref; // Get the icon ref using its name

  if (iconElement) {
    const { x, y } = iconElement.getBoundingClientRect();
    setDesktopIcon(prevIcons => {
      // Create updatedIcons based on the previous state
      const updatedIcons = prevIcons.map(icon =>
        icon.name === iconName
          ? { ...icon, x: x, y: y }
          : icon
      );
        
      const sorted = desktopStateHook.sortDesktopIcons(updatedIcons)
      localStorage.setItem('icons', JSON.stringify(sorted));
      setSortedIcon(sorted) // saved sort icon to state to use when refresh
      return updatedIcons; // Return the updated state
    });
  }
}



function handleDrop(e, name, target, oldFolderID) {
  setDragging(false)
  e.preventDefault();
  e.stopPropagation();

  if (!target || name === target) return; // Exit if folder is empty or same as the icon

  const droppedIcon = desktopIcon.find(icon => icon.name === name);
  


  if(droppedIcon.folderId === target) {
    setKey(prev => prev + 1)

    return; // make sure its not in the same folder
  }


  if (target === 'RecycleBin') {
    setBinRestoreArr(prevArr => {
      const updatedArr = [
        ...prevArr,
        {
          name: name,
          OldFolder: oldFolderID
        }
      ];
      localStorage.setItem('restoreArray', JSON.stringify(updatedArr));
      return updatedArr; 
    });
  } else {
    setBinRestoreArr(prev => {
      const updatedArr = prev.filter(item => item.name !== name);
      localStorage.setItem('restoreArray', JSON.stringify(updatedArr));
      return updatedArr;
    });
  }
  

  if (droppedIcon) {
      setDesktopIcon(prevIcons => {
          const updatedIcons = prevIcons.filter(icon => icon.name !== droppedIcon.name);
          const newIcon = { ...droppedIcon, folderId: target };
          setDropTargetFolder('')
          setDraggedIcon('');
          setKey(prev => prev + 1) //make folder icon by re-mount
          localStorage.setItem('icons', JSON.stringify([...updatedIcons, newIcon]));
          return [...updatedIcons, newIcon];
      });
  }
}

    function remountRunPosition() { // make Run go back to the original position by remounting draggable by changing key
      if(!RunExpand.show && !ErrorPopup) {
        setReMountRun(prev => prev + 1)
      }
    }


    function handleMouseSeen() { //check if user is on the frontend
      setDetectMouse(true)
    }

    // ringMsnOff, createChat, and getChat are now from chatHook


// ObjectState, iconFocusIcon, handleSetFocusItemTrue, deleteTap, inlineStyleExpand, and inlineStyle are now from windowsHook

function handleShow(name) {
  setRightClickDefault(false);

  if (name.startsWith('Poema')) {
    if (!desktopStateHook.tap.includes(name)) {
      desktopStateHook.setTap(prevTap => [...prevTap, name]);
    }
    windowsHook.windowManager.openWindow({
      id: name,
      title: name,
      icon: file4, 
      component: 'PoemContent',
      props: { poemName: name }
    });
    return;
  }

  if(name === '' || !name) return;

  const lowerCaseName = name.toLowerCase().split(' ').join('');
  const allSetItems = windowsHook.ObjectState();

  const itemExists = allSetItems.some(item => item.name.toLowerCase().split(' ').join('') === lowerCaseName);

  const pictureMatch = desktopStateHook.allPicture.find(picture => name.includes(picture.name));
  
  if (pictureMatch) {
    handleDoubleClickPhotoOpen(name, setCurrentPhoto);
    handleShow('Photo');
    return;
  }

  if (!itemExists) {
    setRegErrorPopUp(true);
    setRegErrorPopUpVal(name);
    return;
  }

  allSetItems.forEach((item) => {
    const itemName = item.name.toLowerCase().trim();

    if(itemName === lowerCaseName) {
      setTimeout(() => {
        if(item.type === 'userCreatedFolder') {
          // Handle user-created folders
          item.setter({
            show: true, 
            focusItem: true, 
            hide: false, 
            zIndex: maxZindexRef.current + 1
          });
        } else {
          // Handle static folders
          item.setter(prev => ({
            ...prev, 
            show: true, 
            focusItem: true, 
            hide: false, 
            zIndex: maxZindexRef.current + 1
          }));
        }
        maxZindexRef.current += 1;
      }, 100);
      
      // Your existing special cases...
      if(lowerCaseName === 'mail') clippySendemailfunction();
      if(lowerCaseName === 'winamp') clippySongFunction();
      if(lowerCaseName === 'msn') clippyUsernameFunction();
      if(lowerCaseName === 'mail') clippySendemailfunction();
        if(lowerCaseName === 'winamp') clippySongFunction();
        if(lowerCaseName === 'msn') clippyUsernameFunction();
        if(lowerCaseName === 'nft') {
          handleDoubleClickiframe('Nft', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === 'note') {
          handleDoubleClickiframe('Note', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === 'aiagent') {
          handleDoubleClickiframe('AiAgent', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === '3dobject') {
        handleDoubleClickiframe('3dObject', setOpenProjectExpand, setProjectUrl)
        handleShow('Internet');
        }
        if(lowerCaseName === 'fortune') {
        handleDoubleClickiframe('Fortune', setOpenProjectExpand, setProjectUrl)
        handleShow('Internet');
      }
    } else {
      // Set other items to not focused
      if(item.type === 'userCreatedFolder') {
        item.setter({ focusItem: false });
      } else {
        item.setter(prev => ({ ...prev, focusItem: false }));
      }
    }
  });

  PatchExpand ? null : setTileScreen(false);
  
  if(desktopStateHook.tap.includes(name)) return;
  setStartActive(false);

  const notToOpenList = ['Run', 'Nft', 'Note', 'AiAgent', '3dObject', 'Fortune', 'Bitcoin'];
  if (notToOpenList.includes(name)) return;

  desktopStateHook.setTap(prevTap => [...prevTap, name]);
  setDesktopIcon(prevIcons => prevIcons.map(icon => ({...icon, focus: false})));
}

function handleShowMobile(name) {

  setRightClickDefault(false);

  if (name.startsWith('Poema')) {
    if (!desktopStateHook.tap.includes(name)) {
      desktopStateHook.setTap(prevTap => [...prevTap, name]);
    }
    windowsHook.windowManager.openWindow({
      id: name,
      title: name,
      icon: file4, 
      component: 'PoemContent',
      props: { poemName: name }
    });
    return;
  }

  const now = Date.now()

  if (now - lastTapTime < 300) {

    if(name === '' || !name) return;
  
    const lowerCaseName = name.toLowerCase().split(' ').join('');
  
    const allSetItems = windowsHook.ObjectState() // call all usestate object
  
  const itemExists = allSetItems.some(item => item.name.toLowerCase().split(' ').join('') === lowerCaseName);

  const pictureMatch = desktopStateHook.allPicture.find(picture => name.includes(picture.name));
    
    if (pictureMatch) {
      handleDoubleClickPhotoOpen(name, setCurrentPhoto);
      handleShow('Photo');
      return;
    }
  
    if (!itemExists) {
      setRegErrorPopUp(true);
      setRegErrorPopUpVal(name);
      return;
  }
  
    allSetItems.forEach((item) => {
  
      const itemName = item.name.toLowerCase().trim();
  
      if(itemName === lowerCaseName) {
        setTimeout(() => {
        if(item.type === 'userCreatedFolder') {
          // Handle user-created folders
          item.setter({
            show: true, 
            focusItem: true, 
            hide: false, 
            zIndex: maxZindexRef.current + 1
          });
        } else {
          // Handle static folders
          item.setter(prev => ({
            ...prev, 
            show: true, 
            focusItem: true, 
            hide: false, 
            zIndex: maxZindexRef.current + 1
          }));
        }
        maxZindexRef.current += 1;
      }, 100);
        if(lowerCaseName === 'mail') clippySendemailfunction();
        if(lowerCaseName === 'winamp') clippySongFunction();
        if(lowerCaseName === 'msn') clippyUsernameFunction();
        if(lowerCaseName === 'nft') {
          handleDoubleClickiframe('Nft', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === 'note') {
          handleDoubleClickiframe('Note', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === 'aiagent') {
          handleDoubleClickiframe('AiAgent', setOpenProjectExpand, setProjectUrl)
          handleShow('Internet');
        }
        if(lowerCaseName === '3dobject') {
        handleDoubleClickiframe('3dObject', setOpenProjectExpand, setProjectUrl)
        handleShow('Internet');
        }
        if(lowerCaseName === 'fortune') {
        handleDoubleClickiframe('Fortune', setOpenProjectExpand, setProjectUrl)
        handleShow('Internet');
      }
      }
      if(item.type === 'userCreatedFolder') {
        item.setter({ focusItem: false });
      } else {
        item.setter(prev => ({ ...prev, focusItem: false }));
      }
    });
    PatchExpand ? null : setTileScreen(false)

    if(desktopStateHook.tap.includes(name)) return;
    setStartActive(false)
  
    const notToOpenList = ['Run', 'Nft', 'Note', 'AiAgent', '3dObject', 'Fortune', 'Bitcoin'];
    if (notToOpenList.includes(name)) return;
  
    desktopStateHook.setTap(prevTap => [...prevTap, name]);
    setDesktopIcon(prevIcons => prevIcons.map(icon => ({...icon, focus: false})));
  
  }
  setLastTapTime(now)
}


  function handleClippyFunction(setterFunction, clearFunction, allSetters) {
    // Clear all existing timeouts
    allSetters.forEach((setter, index) => {
      if (setter !== setterFunction) {
        setter(false);
        clearTimeout(allClears[index].current);
      }
    });
    setterFunction(true);
    setShowClippy(true);

    clearTimeout(clearFunction.current);
    if (RandomTimeoutShowClippy.current) clearTimeout(RandomTimeoutShowClippy.current);
    if (firstTimoutShowclippy.current) clearTimeout(firstTimoutShowclippy.current);
    if (SecondRandomTimeoutShowClippy.current) clearTimeout(SecondRandomTimeoutShowClippy.current);

    clearFunction.current = setTimeout(() => {
      setterFunction(false);
      setShowClippy(false);
      setRandomClippyPopup(prev => !prev);
    }, 8000);
  }


  function clippyThanksYouFunction() {
    handleClippyFunction(setClippyThanks, ClearTOclippyThanksYouFunction, allSetters);
  }

  function clippySendemailfunction() {
    handleClippyFunction(setClippySendemail, ClearTOclippySendemailfunction, allSetters);
  }

  function clippySongFunction() {
    handleClippyFunction(setClippySong, ClearTOSongfunction, allSetters);
  }

  function clippyUsernameFunction() {
    handleClippyFunction(setClippyUsername, ClearTOclippyUsernameFunction, allSetters);
  }

  // handleSetFocusItemTrue, deleteTap, inlineStyleExpand, and inlineStyle are now from windowsHook




  // inlineStyleExpand and inlineStyle are now from windowsHook

}

export default App
