import { createContext, useContext } from "react";

const SystemContext = createContext(null);

export const useSystem = () => {
  const context = useContext(SystemContext);
  if (!context) {
    throw new Error("useSystem must be used within SystemProvider");
  }
  return context;
};

export const SystemProvider = ({ children, value }) => {
  return (
    <SystemContext.Provider value={value}>{children}</SystemContext.Provider>
  );
};
