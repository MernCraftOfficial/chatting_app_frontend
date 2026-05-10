import {
  act,
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { FriendStatus, RequestStatus, Username } from "@/types/common";
import env from "@/lib/env";
import { useMessages } from "./messagesContext";
import { getMessagesByReceiverId } from "@/api-calls/messageApiCalls";
export interface ActiveChat {
  _id: string;
  username?: Username;
  email?: string;
  title?: string;
  description?: string;
  unreadMessages?: number;
  requestStatus?: RequestStatus;
  requestedBy?: string;
  isGroup: boolean;
  status?: FriendStatus;
  members?: Array<string>;
  profilePictureUrl?: string;
  lastSeen?: Date;
  language?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface ActiveChatContextProps {
  activeChat: ActiveChat | null;
  setActiveChat: Dispatch<SetStateAction<ActiveChat | null>>;
}

const ActiveChatContext = createContext<ActiveChatContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  let DEFAULT_ACTIVE_CHAT = null;

  const [activeChat, setActiveChat] = useState<ActiveChat | null>(
    DEFAULT_ACTIVE_CHAT,
  );

  const { addNewFriendMessage, messageHistory, updateMessageHistory } =
    useMessages();
  useEffect(() => {
    if (activeChat?._id && !messageHistory?.[activeChat?._id]) {
      (async () => {
        const response = await getMessagesByReceiverId(activeChat?._id);
        if (response?.success) {
          response?.data?.reverse();
          addNewFriendMessage(activeChat?._id, response?.data);
          updateMessageHistory(activeChat?._id);
        }
      })();
    }
  }, [activeChat, addNewFriendMessage, messageHistory, updateMessageHistory]);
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
