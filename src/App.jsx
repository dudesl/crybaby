import React, { useState, useEffect, useRef, } from 'react'
import UserContext from './Context'
import { useSettings } from './core/hooks/useSettings';
import { useChat } from './core/hooks/useChat';
import { useSystem } from './core/hooks/useSystem';
import { useDesktopState } from './core/desktop/useDesktopState';
import { useWindows } from './core/hooks/useWindows';
import { useDesktop } from './core/hooks/useDesktop';
import { WindowProvider } from './core/context/WindowContext';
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
  const windowsHook = useWindows(windowStates, desktopStateHook.UserCreatedFolder, maxZindexRef, tap, setTap, desktopIcon, setDesktopIcon);
  const desktopHook = useDesktop(windowStates, desktopStateHook.allPicture, {
    setTileScreen,
    maxZindexRef,
    PatchExpand,
    setRegErrorPopUp,
    setRegErrorPopUpVal,
    setOpenProjectExpand,
    setProjectUrl,
    setBinRestoreArr,
    setStartActive,
    file4
  });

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
      desktopHook.handleShow('Patch');
    }, 2500);
    
    // Check if Store icon exists to verify data integrity
    if(!desktopIcon.find(icon => icon.name === 'Store')) {
        console.warn("Store icon missing - potential data corruption. Clearing corrupted storage.");
        localStorage.clear();
        // location.reload(); // Removed to prevent infinite loop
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
  windowsHook.iconFocusIcon('') // make icon focus goes false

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






  const contextValue = {
    itemIsBeingDeleted, setItemIsBeingDeleted,
    itemBeingSelected, setItemBeingSelected,
    installIcon, setInstallIcon,
    StoreExpand, setStoreExpand,
    deletepermanently,
    currentRightClickFolder, setCurrentRightClickFolder,
    ringMsnOff,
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
    handleShowInfolderMobile: desktopHook.handleShowInfolderMobile,
    handleShowInfolder: desktopHook.handleShowInfolder,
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
    handleDragStop: desktopHook.handleDragStop,
    key, setKey,
    dragging, setDragging,
    handleOnDrag: desktopHook.handleOnDrag,
    DesktopRef,
    ProjectFolderRef,
    ResumeFolderRef,
    DiskRef,
    handleDrop: desktopHook.handleDrop,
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
    handleShow: desktopHook.handleShow,
    handleShowMobile: desktopHook.handleShowMobile,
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
    createChat: createChat,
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
      <WindowProvider value={windowsHook}>
        <UserContext.Provider value={contextValue}>
          <Login/>
          <WindowsDragLogin/>
        </UserContext.Provider>
      </WindowProvider>
    )
  }

  if(windowsShutDownAnimation) {
    return(
      <WindowProvider value={windowsHook}>
        <UserContext.Provider value={contextValue}>
          <WindowsShutdown/>
        </UserContext.Provider>
      </WindowProvider>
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
      <WindowProvider value={windowsHook}>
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
            onClose={() => windowsHook.deleteTap(win.id)}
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
      </WindowProvider>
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
