import { useState } from "react";
import { storage } from "../../services/localStorage/storageService";

/**
 * Hook for application settings
 * Manages theme, background, icon size, etc.
 */
export const useSettings = () => {
  const [localBg, setLocalBg] = useState(() => {
    const prevBg = storage.getBackground();
    return prevBg || null;
  });

  const [localEffect, setLocalEffect] = useState(() => {
    const prevEffect = storage.getEffect();
    return prevEffect || null;
  });

  const [bgRotation, setBgRotation] = useState(() => {
    const saved = storage.get("isWallpaperOn");
    if (saved?.bgRotation !== undefined) return saved.bgRotation;
    storage.set("isWallpaperOn", { bgRotation: true });
    return true;
  });

  const [backgroundImageUrl, setBackgroundImageUrl] = useState("");
  const [tileBG, setTileBG] = useState("#098684");
  const [tileScreen, setTileScreen] = useState(false);
  const [themeDragBar, setThemeDragBar] = useState(() => {
    return storage.getBarColor() || "#14045c";
  });

  const [iconScreenSize, setIconScreenSize] = useState(() => {
    const savedIconSize = storage.getIconSize();
    return savedIconSize ? Number(savedIconSize) : 0;
  });

  const [iconSize, setIconSize] = useState(false);

  const [weather, setWeather] = useState(() => {
    const storedTempF = storage.get("tempF");
    const storedIconCode = storage.get("iconCode");
    if (storedTempF && storedIconCode) {
      return { temp: storedTempF, code: parseInt(storedIconCode) };
    }
    return null;
  });

  const [city, setCity] = useState(() => {
    const storedCity = storage.get("city");
    return storedCity || null;
  });

  const [Cel, setCel] = useState(true); // Celsius or Fahrenheit

  // Save theme drag bar to localStorage when it changes
  const updateThemeDragBar = (color) => {
    setThemeDragBar(color);
    storage.setBarColor(color);
  };

  return {
    localBg,
    setLocalBg,
    localEffect,
    setLocalEffect,
    bgRotation,
    setBgRotation,
    backgroundImageUrl,
    setBackgroundImageUrl,
    tileBG,
    setTileBG,
    tileScreen,
    setTileScreen,
    themeDragBar,
    setThemeDragBar: updateThemeDragBar,
    iconScreenSize,
    setIconScreenSize,
    iconSize,
    setIconSize,
    weather,
    setWeather,
    city,
    setCity,
    Cel,
    setCel,
  };
};
