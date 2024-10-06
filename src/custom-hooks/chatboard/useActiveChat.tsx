import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { FriendStatus } from "./useFriends";

interface ActiveChat {
  _id: string;
  username?: string;
  email?: string;
  title?: string;
  description?: string;
  isGroup: boolean;
  status?: FriendStatus;
  profilePictureUrl: string;
  lastSeen?: Date;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

interface ActiveChatContextProps {
  activeChat: ActiveChat | null;
  setActiveChat: Dispatch<SetStateAction<ActiveChat | null>>;
}

const ActiveChatContext = createContext<ActiveChatContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [activeChat, setActiveChat] = useState<ActiveChat | null>({
    _id: "mohit",
    username: "mohit",
    email: "mohit",
    title: "mohit",
    description: "mohit",
    isGroup: false,
    profilePictureUrl: "mohit",
    lastSeen: new Date(),
    language: "mohit",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return (
    <ActiveChatContext.Provider value={{ activeChat, setActiveChat }}>
      {children}
    </ActiveChatContext.Provider>
  );
}

export const useActiveChat = () => {
  const context = useContext(ActiveChatContext);
  if (context === null) {
    throw new Error("Context is null");
  }

  return context;
};
