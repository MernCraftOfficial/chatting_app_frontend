import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { FriendStatus, Username } from "@/types/common";
import env from "@/lib/env";
export interface ActiveChat {
  _id: string;
  username?: Username;
  email?: string;
  title?: string;
  description?: string;
  isGroup: boolean;
  status?: FriendStatus;
  members?: Array<string>;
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
  let DEFAULT_ACTIVE_CHAT = null;
  if (env.APP_ENV == "dev") {
    DEFAULT_ACTIVE_CHAT = env.DEFAULT_ACTIVE_CHAT;
  }

  const [activeChat, setActiveChat] = useState<ActiveChat | null>(
    DEFAULT_ACTIVE_CHAT
  );
  return (
    <ActiveChatContext.Provider value={{ activeChat, setActiveChat }}>
      {children}
    </ActiveChatContext.Provider>
  );
}

export const useActiveChat = () => {
  const context = useContext(ActiveChatContext);
  if (context === null) {
    throw new Error("Active chat Context is null");
  }

  return context;
};
