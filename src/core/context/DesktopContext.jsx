import { createContext, useContext } from "react";

const DesktopContext = createContext(null);

export const useDesktop = () => {
  const context = useContext(DesktopContext);
  if (!context) {
    throw new Error("useDesktop must be used within DesktopProvider");
  }
  return context;
};

export const DesktopProvider = ({ children, value }) => {
  return (
    <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>
  );
};
