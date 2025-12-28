import React, { useState, useRef, useEffect } from "react";
import { fileSystemService } from "../../services/fileSystem/fileSystemService";

/**
 * Hook for managing desktop state
 * Extracts all desktop-related state from App.jsx
 */
export const useDesktopState = () => {
  // Desktop icons state
  const [desktopIcon, setDesktopIcon] = useState(() => {
    return fileSystemService.getDesktopIcons();
  });

  // User created folders
  const [UserCreatedFolder, setUserCreatedFolder] = useState(() => {
    return fileSystemService.getUserFolders();
  });

  const UserCreatedFolderRef = useRef([]);

  useEffect(() => {
    UserCreatedFolderRef.current = UserCreatedFolder.map(
      (_, i) => UserCreatedFolderRef.current[i] || React.createRef()
    );
  }, [UserCreatedFolder]);

  // Desktop interaction state
  const [itemIsBeingDeleted, setItemIsBeingDeleted] = useState("");
  const [itemBeingSelected, setItemBeingSelected] = useState(null);
  const [currentRightClickFolder, setCurrentRightClickFolder] =
    useState("Desktop");
  const [inFolder, setInFolder] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [key, setKey] = useState(0);
  const [sortedIcon, setSortedIcon] = useState([]);
  const [sortIconTrigger, setSortIconTrigger] = useState(0);
  const [deleteIcon, setDeleteIcon] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [draggedIcon, setDraggedIcon] = useState(null);
  const [dropTargetFolder, setDropTargetFolder] = useState(null);

  // Refs for folders
  const DesktopRef = useRef(null);
  const ProjectFolderRef = useRef(null);
  const ResumeFolderRef = useRef(null);
  const BinRef = useRef(null);
  const DiskRef = useRef(null);
  const PictureRef = useRef(null);
  const UtilityRef = useRef(null);
  const refBeingClicked = useRef(null);

  // Folder navigation
  const [undo, setUndo] = useState(["MyComputer"]);
  const [selectedFolder, setSelectedFolder] = useState({
    label: "MyComputer",
    img: null,
  });
  const [currentFolder, setCurrentFolder] = useState("MyComputer");

  // Right click state
  const [rightClickBin, setRightClickBin] = useState(false);
  const [iconBeingRightClicked, setIconBeingRightClicked] = useState({});
  const [rightClickIcon, setRightClickIcon] = useState(false);
  const [rightClickDefault, setRightClickDefault] = useState(false);
  const [rightClickPosition, setRightClickPosition] = useState({ x: 0, y: 0 });
  const timerRef = useRef(null);

  // Tap tracking (for double-click detection)
  const [tap, setTap] = useState([]);
  const [lastTapTime, setLastTapTime] = useState(0);

  // Photo viewing
  const [currentPhoto, setCurrentPhoto] = useState({});
  const allPicture = desktopIcon.filter((picture) => picture.type === ".jpeg");

  // Icon sorting
  function sortDesktopIcons(iconArr) {
    if (!Array.isArray(iconArr)) return [];

    const lesserXItems = [];

    const sortedIcons = [...iconArr].sort((a, b) => {
      if (a.y === b.y) {
        if (a.x > b.x) {
          if (!lesserXItems.includes(a)) {
            lesserXItems.push(a);
          }
        }
      }
      return a.y - b.y;
    });

    const firstArr = sortedIcons.filter((item) => !lesserXItems.includes(item));
    return [...firstArr, ...lesserXItems];
  }

  return {
    // State
    desktopIcon,
    setDesktopIcon,
    UserCreatedFolder,
    setUserCreatedFolder,
    UserCreatedFolderRef,
    itemIsBeingDeleted,
    setItemIsBeingDeleted,
    itemBeingSelected,
    setItemBeingSelected,
    currentRightClickFolder,
    setCurrentRightClickFolder,
    inFolder,
    setInFolder,
    refresh,
    setRefresh,
    key,
    setKey,
    sortedIcon,
    setSortedIcon,
    sortIconTrigger,
    setSortIconTrigger,
    deleteIcon,
    setDeleteIcon,
    dragging,
    setDragging,
    draggedIcon,
    setDraggedIcon,
    dropTargetFolder,
    setDropTargetFolder,
    undo,
    setUndo,
    selectedFolder,
    setSelectedFolder,
    currentFolder,
    setCurrentFolder,
    rightClickBin,
    setRightClickBin,
    iconBeingRightClicked,
    setIconBeingRightClicked,
    rightClickIcon,
    setRightClickIcon,
    rightClickDefault,
    setRightClickDefault,
    rightClickPosition,
    setRightClickPosition,
    timerRef,
    tap,
    setTap,
    lastTapTime,
    setLastTapTime,
    currentPhoto,
    setCurrentPhoto,
    allPicture,

    // Refs
    DesktopRef,
    ProjectFolderRef,
    ResumeFolderRef,
    BinRef,
    DiskRef,
    PictureRef,
    UtilityRef,
    refBeingClicked,

    // Functions
    sortDesktopIcons,
  };
};
