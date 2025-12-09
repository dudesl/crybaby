import { createContext, useContext } from "react";

const WindowContext = createContext(null);

export const useWindows = () => {
  const context = useContext(WindowContext);
  if (!context) {
    throw new Error("useWindows must be used within WindowProvider");
  }
  return context;
};

export const WindowProvider = ({ children, value }) => {
  return (
    <WindowContext.Provider value={value}>{children}</WindowContext.Provider>
  );
};
