import React from "react";
import { DesktopProvider } from "./DesktopContext";
import { WindowProvider } from "./WindowContext";
import { SettingsProvider } from "./SettingsContext";
import { ChatProvider } from "./ChatContext";
import { SystemProvider } from "./SystemContext";
import { useDesktop } from "../hooks/useDesktop";
import { useWindows } from "../hooks/useWindows";
import { useSettings } from "../hooks/useSettings";
import { useChat } from "../hooks/useChat";
import { useSystem } from "../hooks/useSystem";

/**
 * Combined provider that wraps all context providers
 * This maintains compatibility with the existing context during migration
 */
export const AppProviders = ({
  children,
  windowStates,
  allPicture,
  maxZindexRef,
  UserCreatedFolder,
  setBinRestoreArr,
}) => {
  const settingsValue = useSettings();
  const systemValue = useSystem();
  const chatValue = useChat();

  const windowValue = useWindows(windowStates, UserCreatedFolder, maxZindexRef);
  const desktopValue = useDesktop(windowStates, allPicture);

  return (
    <SystemProvider value={systemValue}>
      <SettingsProvider value={settingsValue}>
        <ChatProvider value={chatValue}>
          <WindowProvider value={windowValue}>
            <DesktopProvider value={desktopValue}>{children}</DesktopProvider>
          </WindowProvider>
        </ChatProvider>
      </SettingsProvider>
    </SystemProvider>
  );
};

// Re-export all hooks for convenience
export { useDesktop } from "./DesktopContext";
export { useWindows } from "./WindowContext";
export { useSettings } from "./SettingsContext";
export { useChat } from "./ChatContext";
export { useSystem } from "./SystemContext";
