import { createContext, FC, useState, ReactNode } from "react";
interface Navbar {
  logo?: boolean;
  title?: boolean;
  search?: boolean;
  theme?: boolean;
  login?: boolean;
  userProfile?: boolean;
}

interface NavbarContextProps {
  content?: Navbar | null;
  setContent?: (content: Navbar) => null | void;
}

const NavbarContext = createContext<NavbarContextProps | null>(null);
const Provider: FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<Navbar | null>(null);
  const addContent = () => {};
  return (
    <NavbarContext.Provider value={{ content, setContent }}>
      {children}
    </NavbarContext.Provider>
  );
};
