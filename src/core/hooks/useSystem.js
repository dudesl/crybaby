import { useState, useRef } from "react";

/**
 * Hook for system-level state management
 * Handles login, shutdown, notifications, etc.
 */
export const useSystem = () => {
  const [login, setLogin] = useState(true);
  const [loading, setLoading] = useState(true);
  const [windowsShutDownAnimation, setWindowsShutDownAnimation] =
    useState(false);
  const [shutdownWindow, setShutdownWindow] = useState(false);
  const [detectMouse, setDetectMouse] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [startActive, setStartActive] = useState(false);
  const [time, setTime] = useState("");
  const [regErrorPopUp, setRegErrorPopUp] = useState(false);
  const [regErrorPopUpVal, setRegErrorPopUpVal] = useState("");
  const [ErrorPopup, setErrorPopup] = useState(false);
  const [newsPopup, setNewsPopup] = useState(false);
  const [runCatVideo, setRunCatVideo] = useState(false);
  const [chatBotActive, setChatBotActive] = useState(false);

  // Clippy state
  const [clippyUsername, setClippyUsername] = useState(false);
  const [clippySong, setClippySong] = useState(false);
  const [clippySendemail, setClippySendemail] = useState(false);
  const [clippyThanks, setClippyThanks] = useState(false);
  const [clippyTouched, setClippyTouched] = useState(false);
  const [randomClippyPopup, setRandomClippyPopup] = useState(false);
  const [clippyIndex, setClippyIndex] = useState(0);
  const [showClippy, setShowClippy] = useState(false);

  // Clippy refs
  const ClearTOdonttouch = useRef(null);
  const ClearTOSongfunction = useRef(null);
  const ClearTOclippySendemailfunction = useRef(null);
  const ClearTOclippyThanksYouFunction = useRef(null);
  const ClearTOclippyUsernameFunction = useRef(null);
  const firstTimoutShowclippy = useRef(null);
  const RandomTimeoutShowClippy = useRef(null);
  const SecondRandomTimeoutShowClippy = useRef(null);

  return {
    login,
    setLogin,
    loading,
    setLoading,
    windowsShutDownAnimation,
    setWindowsShutDownAnimation,
    shutdownWindow,
    setShutdownWindow,
    detectMouse,
    setDetectMouse,
    isTouchDevice,
    setIsTouchDevice,
    startActive,
    setStartActive,
    time,
    setTime,
    regErrorPopUp,
    setRegErrorPopUp,
    regErrorPopUpVal,
    setRegErrorPopUpVal,
    ErrorPopup,
    setErrorPopup,
    newsPopup,
    setNewsPopup,
    runCatVideo,
    setRunCatVideo,
    chatBotActive,
    setChatBotActive,
    clippyUsername,
    setClippyUsername,
    clippySong,
    setClippySong,
    clippySendemail,
    setClippySendemail,
    clippyThanks,
    setClippyThanks,
    clippyTouched,
    setClippyTouched,
    randomClippyPopup,
    setRandomClippyPopup,
    clippyIndex,
    setClippyIndex,
    showClippy,
    setShowClippy,
    ClearTOdonttouch,
    ClearTOSongfunction,
    ClearTOclippySendemailfunction,
    ClearTOclippyThanksYouFunction,
    ClearTOclippyUsernameFunction,
    firstTimoutShowclippy,
    RandomTimeoutShowClippy,
    SecondRandomTimeoutShowClippy,
  };
};
