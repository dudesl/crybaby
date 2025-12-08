import { useState, useCallback, useRef } from 'react';

export const useWindowManager = () => {
  const [windows, setWindows] = useState([]);
  const maxZIndexRef = useRef(100);

  const openWindow = useCallback((config) => {
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === config.id);
      if (existing) {
        // Focus existing
        maxZIndexRef.current += 1;
        return prev.map((w) =>
          w.id === config.id
            ? { ...w, isMinimized: false, zIndex: maxZIndexRef.current }
            : w
        );
      }
      // Add new
      maxZIndexRef.current += 1;
      return [...prev, { 
        ...config, 
        isMinimized: false, 
        isMaximized: false, 
        zIndex: maxZIndexRef.current 
      }];
    });
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const focusWindow = useCallback((id) => {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      if (!target) return prev;
      
      if (target.zIndex === maxZIndexRef.current) return prev; // Already on top

      maxZIndexRef.current += 1;
      return prev.map((w) =>
        w.id === id
          ? { ...w, zIndex: maxZIndexRef.current, isMinimized: false }
          : w
      );
    });
  }, []);

  const toggleMinimize = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMinimized: !w.isMinimized } : w
      )
    );
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      )
    );
  }, []);

  const updateWindowPos = useCallback((id, { x, y }) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, x, y } : w
      )
    );
  }, []);

  return {
    windows,
    openWindow,
    closeWindow,
    focusWindow,
    toggleMinimize,
    toggleMaximize,
    updateWindowPos
  };
};
