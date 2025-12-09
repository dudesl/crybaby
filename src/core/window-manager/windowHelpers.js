import { WindowStateManager } from "./windowStateManager";

/**
 * Helper functions for window management
 * Extracted from App.jsx
 */
export const windowHelpers = {
  /**
   * Focus icon and unfocus others
   */
  iconFocusIcon: (name, desktopIcon, setDesktopIcon, ObjectState) => {
    const passedName = name.toLowerCase().split(" ").join("");
    const allSetItems = ObjectState();

    const updateddesktopIcon = desktopIcon.map((icon) => {
      const iconName = icon.name.toLowerCase().split(" ").join("");
      if ("focus" in icon) {
        return { ...icon, focus: iconName === passedName };
      }
      return { ...icon, focus: false };
    });
    setDesktopIcon(updateddesktopIcon);

    allSetItems.forEach((item) => {
      const itemName = item.name.toLowerCase().split(" ").join("") + "folder";
      item.setter((prev) => ({ ...prev, focus: passedName === itemName }));
    });
  },

  /**
   * Set focus item to true for a specific window
   */
  handleSetFocusItemTrue: (name, maxZindexRef, ObjectState, setDesktopIcon) => {
    const LowerCaseName = name.toLowerCase().split(" ").join("");
    const setState = ObjectState();

    const newZIndex = (maxZindexRef.current || 0) + 1;

    setState.forEach((item) => {
      const itemName = item.name.toLowerCase();

      if (itemName === LowerCaseName) {
        if (item.type === "userCreatedFolder") {
          item.setter({
            focusItem: true,
            zIndex: newZIndex,
          });
        } else {
          item.setter((prev) => ({
            ...prev,
            focusItem: true,
            zIndex: newZIndex,
          }));
        }
        maxZindexRef.current = newZIndex;
      } else {
        if (item.type === "userCreatedFolder") {
          item.setter({ focusItem: false });
        } else {
          item.setter((prev) => ({ ...prev, focusItem: false }));
        }
      }
    });

    if (setDesktopIcon) {
      setDesktopIcon((prevIcons) =>
        prevIcons.map((icon) => ({ ...icon, focus: false }))
      );
    }
  },

  /**
   * Get inline style for expanded windows
   */
  inlineStyleExpand: (name, ObjectState) => {
    const passedName = name.split(" ").join("").toLowerCase();
    const setState = ObjectState();

    const item = setState.find((item) => {
      const itemName = item.name.split(" ").join("").toLowerCase();
      return itemName === passedName;
    });

    if (item) {
      return {
        display: item.usestate.show ? "block" : "",
        maxWidth: "none",
        width: "100%",
        height: "calc(100% - 37px)",
        left: `${
          item.usestate.x <= 0
            ? Math.abs(item.usestate.x) * 2 + item.usestate.x
            : -item.usestate.x
        }px`,
        top: `${
          item.usestate.y <= 0
            ? Math.abs(item.usestate.y) * 2 + item.usestate.y
            : -item.usestate.y
        }px`,
        opacity: item.usestate.hide ? "0" : "1",
        zIndex: item.usestate.hide
          ? "-1"
          : item.usestate.focusItem
          ? "999"
          : item.usestate.zIndex,
        pointerEvents: item.usestate.hide ? "none" : "auto",
        resize: item.usestate.expand ? "none" : "",
      };
    }
    return {};
  },

  /**
   * Get inline style for windows
   */
  inlineStyle: (name, ObjectState) => {
    const setState = ObjectState();
    const passedName = name.split(" ").join("").toLowerCase();

    const item = setState.find((item) => {
      const itemName = item.name.split(" ").join("").toLowerCase();
      return itemName === passedName;
    });

    if (item) {
      return {
        display: item.usestate.show ? "block" : "",
        opacity: item.usestate.hide ? "0" : "1",
        zIndex: item.usestate.hide
          ? "-1"
          : item.usestate.focusItem
          ? "999"
          : item.usestate.zIndex,
        pointerEvents: item.usestate.hide ? "none" : "auto",
      };
    }

    return {};
  },

  /**
   * Delete tap (close window)
   */
  deleteTap: (name, tap, setTap, ObjectState, windowManager) => {
    // Handle managed windows (Poems)
    if (name.startsWith("Poema")) {
      windowManager.closeWindow(name);
      setTap((prevTap) => prevTap.filter((item) => item !== name));
      return;
    }

    const lowerCaseName = name.toLowerCase().split(" ").join("");
    const setState = ObjectState();

    setState.forEach((item) => {
      const itemName = item.name.toLowerCase();
      if (itemName === lowerCaseName) {
        if (item.type === "userCreatedFolder") {
          item.setter({ hide: true, show: false, focusItem: false });
        } else {
          item.setter((prev) => ({
            ...prev,
            hide: true,
            show: false,
            focusItem: false,
          }));
        }
      }
    });

    setTap((prevTap) => prevTap.filter((item) => item !== name));
  },
};
