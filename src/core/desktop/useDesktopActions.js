import { useCallback } from 'react';
import { getAppConfig, appExists } from '../../apps/registry/appRegistry';
import { handleDoubleClickPhotoOpen, handleDoubleClickiframe } from '../../utils/functions/appFunctions';
import { WindowStateManager } from '../window-manager/windowStateManager';

/**
 * Hook for desktop actions
 * Extracts action functions from App.jsx
 */
export const useDesktopActions = ({
  setRightClickDefault,
  tap,
  setTap,
  windowManager,
  file4,
  desktopIcon,
  setDesktopIcon,
  allPicture,
  setCurrentPhoto,
  setRegErrorPopUp,
  setRegErrorPopUpVal,
  maxZindexRef,
  ObjectState,
  setOpenProjectExpand,
  setProjectUrl,
  setStartActive,
  setTileScreen,
  PatchExpand
}) => {

  /**
   * Handle showing/opening an application (desktop version)
   */
  const handleShow = useCallback((name) => {
    setRightClickDefault(false);

    // Handle Poems (window-based apps)
    if (name.startsWith('Poema')) {
      if (!tap.includes(name)) {
        setTap(prevTap => [...prevTap, name]);
      }
      windowManager.openWindow({
        id: name,
        title: name,
        icon: file4,
        component: 'PoemContent',
        props: { poemName: name }
      });
      return;
    }

    if (name === '' || !name) return;

    const lowerCaseName = name.toLowerCase().split(' ').join('');
    const allSetItems = ObjectState();

    const itemExists = allSetItems.some(item => item.name.toLowerCase().split(' ').join('') === lowerCaseName);

    const pictureMatch = allPicture.find(picture => name.includes(picture.name));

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

      if (itemName === lowerCaseName) {
        setTimeout(() => {
          if (item.type === 'userCreatedFolder') {
            item.setter({
              show: true,
              focusItem: true,
              hide: false,
              zIndex: maxZindexRef.current + 1
            });
          } else {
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

        // Special cases for apps that open in browser
        if (lowerCaseName === 'mail') {
          // clippySendemailfunction();
        }
        if (lowerCaseName === 'winamp') {
          // clippySongFunction();
        }
        if (lowerCaseName === 'msn') {
          // clippyUsernameFunction();
        }
        if (lowerCaseName === 'nft') {
          handleDoubleClickiframe('Nft', setOpenProjectExpand, setProjectUrl);
          handleShow('Internet');
        }
        if (lowerCaseName === 'note') {
          handleDoubleClickiframe('Note', setOpenProjectExpand, setProjectUrl);
          handleShow('Internet');
        }
        if (lowerCaseName === 'aiagent') {
          handleDoubleClickiframe('AiAgent', setOpenProjectExpand, setProjectUrl);
          handleShow('Internet');
        }
        if (lowerCaseName === '3dobject') {
          handleDoubleClickiframe('3dObject', setOpenProjectExpand, setProjectUrl);
          handleShow('Internet');
        }
        if (lowerCaseName === 'fortune') {
          handleDoubleClickiframe('Fortune', setOpenProjectExpand, setProjectUrl);
          handleShow('Internet');
        }
      } else {
        if (item.type === 'userCreatedFolder') {
          item.setter({ focusItem: false });
        } else {
          item.setter(prev => ({ ...prev, focusItem: false }));
        }
      }
    });

    if (!PatchExpand) setTileScreen(false);

    if (tap.includes(name)) return;
    setStartActive(false);

    const notToOpenList = ['Run', 'Nft', 'Note', 'AiAgent', '3dObject', 'Fortune', 'Bitcoin'];
    if (notToOpenList.includes(name)) return;

    setTap(prevTap => [...prevTap, name]);
    setDesktopIcon(prevIcons => prevIcons.map(icon => ({ ...icon, focus: false })));
  }, [
    setRightClickDefault,
    tap,
    setTap,
    windowManager,
    file4,
    desktopIcon,
    setDesktopIcon,
    allPicture,
    setCurrentPhoto,
    setRegErrorPopUp,
    setRegErrorPopUpVal,
    maxZindexRef,
    ObjectState,
    setOpenProjectExpand,
    setProjectUrl,
    setStartActive,
    setTileScreen,
    PatchExpand
  ]);

  /**
   * Handle showing/opening an application (mobile version)
   */
  const handleShowMobile = useCallback((name, lastTapTime, setLastTapTime) => {
    setRightClickDefault(false);

    if (name.startsWith('Poema')) {
      if (!tap.includes(name)) {
        setTap(prevTap => [...prevTap, name]);
      }
      windowManager.openWindow({
        id: name,
        title: name,
        icon: file4,
        component: 'PoemContent',
        props: { poemName: name }
      });
      return;
    }

    const now = Date.now();

    if (now - lastTapTime < 300) {
      if (name === '' || !name) return;

      const lowerCaseName = name.toLowerCase().split(' ').join('');
      const allSetItems = ObjectState();

      const itemExists = allSetItems.some(item => item.name.toLowerCase().split(' ').join('') === lowerCaseName);

      const pictureMatch = allPicture.find(picture => name.includes(picture.name));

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

        if (itemName === lowerCaseName) {
          setTimeout(() => {
            if (item.type === 'userCreatedFolder') {
              item.setter({
                show: true,
                focusItem: true,
                hide: false,
                zIndex: maxZindexRef.current + 1
              });
            } else {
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

          // Special cases
          if (lowerCaseName === 'mail') {
            // clippySendemailfunction();
          }
          if (lowerCaseName === 'winamp') {
            // clippySongFunction();
          }
          if (lowerCaseName === 'msn') {
            // clippyUsernameFunction();
          }
          if (lowerCaseName === 'nft') {
            handleDoubleClickiframe('Nft', setOpenProjectExpand, setProjectUrl);
            handleShow('Internet');
          }
          if (lowerCaseName === 'note') {
            handleDoubleClickiframe('Note', setOpenProjectExpand, setProjectUrl);
            handleShow('Internet');
          }
          if (lowerCaseName === 'aiagent') {
            handleDoubleClickiframe('AiAgent', setOpenProjectExpand, setProjectUrl);
            handleShow('Internet');
          }
          if (lowerCaseName === '3dobject') {
            handleDoubleClickiframe('3dObject', setOpenProjectExpand, setProjectUrl);
            handleShow('Internet');
          }
          if (lowerCaseName === 'fortune') {
            handleDoubleClickiframe('Fortune', setOpenProjectExpand, setProjectUrl);
            handleShow('Internet');
          }
        } else {
          if (item.type === 'userCreatedFolder') {
            item.setter({ focusItem: false });
          } else {
            item.setter(prev => ({ ...prev, focusItem: false }));
          }
        }
      });

      if (!PatchExpand) setTileScreen(false);

      if (tap.includes(name)) return;
      setStartActive(false);

      const notToOpenList = ['Run', 'Nft', 'Note', 'AiAgent', '3dObject', 'Fortune', 'Bitcoin'];
      if (notToOpenList.includes(name)) return;

      setTap(prevTap => [...prevTap, name]);
      setDesktopIcon(prevIcons => prevIcons.map(icon => ({ ...icon, focus: false })));
    }
    
    if (setLastTapTime) setLastTapTime(now);
  }, [
    setRightClickDefault,
    tap,
    setTap,
    windowManager,
    file4,
    desktopIcon,
    setDesktopIcon,
    allPicture,
    setCurrentPhoto,
    setRegErrorPopUp,
    setRegErrorPopUpVal,
    maxZindexRef,
    ObjectState,
    setOpenProjectExpand,
    setProjectUrl,
    setStartActive,
    setTileScreen,
    PatchExpand
  ]);

  /**
   * Handle showing app when inside a folder
   */
  const handleShowInfolder = useCallback((name, type, setCurrentFolder, setSelectedFolder, setUndo, imageMapping) => {
    setRightClickDefault(false);

    if (name === 'Hard Disk (C:)') {
      setCurrentFolder('DiskC');
      setSelectedFolder({ label: 'Hard Disk (C:)', img: imageMapping(name) });
      setUndo(prev => [...prev, 'DiskC']);
      return;
    }

    if (name === 'Hard Disk (D:)') {
      setCurrentFolder('DiskD');
      setSelectedFolder({ label: 'Hard Disk (D:)', img: imageMapping(name) });
      setUndo(prev => [...prev, 'DiskD']);
      return;
    }

    if (name === 'Resume') {
      setCurrentFolder('Resume');
      setSelectedFolder({ label: 'Resume', img: imageMapping(name) });
      setUndo(prev => [...prev, 'Resume']);
      return;
    }

    if (name === 'Project') {
      setCurrentFolder('Project');
      setSelectedFolder({ label: 'Project', img: imageMapping(name) });
      setUndo(prev => [...prev, 'Project']);
      return;
    }

    if (name === 'Picture') {
      setCurrentFolder('Picture');
      setSelectedFolder({ label: 'Picture', img: imageMapping(name) });
      setUndo(prev => [...prev, 'Picture']);
      return;
    }

    if (name === 'Utility') {
      setCurrentFolder('Utility');
      setSelectedFolder({ label: 'Utility', img: imageMapping(name) });
      setUndo(prev => [...prev, 'Utility']);
      return;
    }

    if (type === 'folder') {
      setCurrentFolder(name);
      setSelectedFolder({ label: name, img: imageMapping('Project') });
      setUndo(prev => [...prev, name]);
      return;
    }

    handleShow(name);
  }, [setRightClickDefault, handleShow]);

  /**
   * Handle showing app when inside a folder (mobile)
   */
  const handleShowInfolderMobile = useCallback((name, type, lastTapTime, setLastTapTime, setCurrentFolder, setSelectedFolder, setUndo, imageMapping) => {
    setRightClickDefault(false);

    const now = Date.now();

    if (now - lastTapTime < 300) {
      if (name === 'Hard Disk (C:)') {
        setTimeout(() => {
          setCurrentFolder('DiskC');
        }, 100);
        setSelectedFolder({ label: 'Hard Disk (C:)', img: imageMapping(name) });
        setUndo(prev => [...prev, 'DiskC']);
        return;
      }

      if (name === 'Hard Disk (D:)') {
        setTimeout(() => {
          setCurrentFolder('DiskD');
        }, 100);
        setSelectedFolder({ label: 'Hard Disk (D:)', img: imageMapping(name) });
        setUndo(prev => [...prev, 'DiskD']);
        return;
      }

      if (name === 'Resume') {
        setTimeout(() => {
          setCurrentFolder('Resume');
        }, 100);
        setSelectedFolder({ label: 'Resume', img: imageMapping(name) });
        setUndo(prev => [...prev, 'Resume']);
        return;
      }

      if (name === 'Project') {
        setTimeout(() => {
          setCurrentFolder('Project');
        }, 100);
        setSelectedFolder({ label: 'Project', img: imageMapping(name) });
        setUndo(prev => [...prev, 'Project']);
        return;
      }

      if (name === 'Picture') {
        setTimeout(() => {
          setCurrentFolder('Picture');
        }, 100);
        setSelectedFolder({ label: 'Picture', img: imageMapping(name) });
        setUndo(prev => [...prev, 'Picture']);
        return;
      }

      if (name === 'Utility') {
        setTimeout(() => {
          setCurrentFolder('Utility');
        }, 100);
        setSelectedFolder({ label: 'Utility', img: imageMapping(name) });
        setUndo(prev => [...prev, 'Utility']);
        return;
      }

      if (type === 'folder') {
        setTimeout(() => {
          setCurrentFolder(name);
        }, 100);
        setSelectedFolder({ label: name, img: imageMapping('Project') });
        setUndo(prev => [...prev, name]);
        return;
      }

      handleShowMobile(name, lastTapTime, setLastTapTime);
    }
    
    if (setLastTapTime) setLastTapTime(now);
  }, [setRightClickDefault, handleShowMobile]);

  return {
    handleShow,
    handleShowMobile,
    handleShowInfolder,
    handleShowInfolderMobile
  };
};

