import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { FriendStatus, Username } from "@/types/common";
import { Friend } from "./useFriends";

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
  const [activeChat, setActiveChat] = useState<ActiveChat | null>({
    _id: "user_123",
    username: { firstname: "xyz", lastname: "asfd;;" },
    email: "chat_user@example.com",
    title: "Team Project",
    description: "This chat is for discussing the team project.",
    isGroup: false,
    status: "ACTIVE", // assuming FriendStatus has values like "online", "offline", etc.
    members: ["user1", "user2", "user3"],
    profilePictureUrl: "https://example.com/profile-pic.jpg",
    lastSeen: new Date("2024-10-30T14:30:00Z"),
    language: "English",
    createdAt: new Date("2024-01-15T10:00:00Z"),
    updatedAt: new Date("2024-10-30T14:30:00Z"),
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
    throw new Error("Active chat Context is null");
  }

  return context;
};
