import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import env from "@/lib/env";
import { getMessagesByReceiverId } from "@/api-calls/messageApiCalls";
import { useQuery } from "@/contexts/queryContext";

export type MessageType = "text" | "image" | "video" | "file" | "audio";
export type MessageStatus = "pending" | "sent" | "received" | "read";
export interface Message {
  _id: string;
  content: string;
  sender: string;
  receiver: string;
  messageStatus: MessageStatus;
  messageType: MessageType;
  receivedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface MessagesByUser {
  [userId: string]: Message[]; // Each userId maps to an array of messages
}

interface MessageContextProps {
  messages: MessagesByUser | null;
  lastMessage: any | null;
  unreadMessages: any | null;
  setMessages: (messages: MessagesByUser) => void;
  addMessage: (userId: string, message: Message) => void;
  addNewFriendMessage: (userId: string, messages: Message[]) => void;
  updateMessage: (
    userId: string,
    message: Partial<Message> & { _id: string }
  ) => void;
  deleteMessage: (user_id: string, message_id: string) => void;
  deleteAllMessages: (user_id: string) => void;
  deleteAllUserMessages: () => void;
}

const MessageContext = createContext<MessageContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  let DEFAULT_MSG = null;
  if (env.APP_ENV == "dev") {
    DEFAULT_MSG = env.DEFAULT_MSG;
  }

  const { call } = useQuery();
  const [messages, setMessages] = useState<MessagesByUser | null>(DEFAULT_MSG);
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [unreadMessages, setUnreadMessages] = useState<any>(null);
  const addMessage = (userId: string, message: Message) => {
    setMessages((prev) => ({
      ...prev,
      [userId]: [...(prev?.[userId] ?? []), message],
    }));
    return;
  };

  const addNewFriendMessage = (userId: string, messages: Message[]) => {
    setMessages((prev) => ({ ...prev, [userId]: messages }));
    setLastMessage({
      [userId]: messages?.[messages?.length - 1]?.content,
    });
  };

  const updateMessage = (
    userId: string,
    message: Partial<Message> & { _id: string }
  ) => {
    const updatedMessage = messages?.[userId]?.map((msg) => {
      if (msg?._id === message?._id) {
        return { ...msg, ...message };
      }
      return msg;
    });

    console.log(messages, updateMessage, userId, message);

    setMessages((prev) => ({ ...prev, [userId]: updatedMessage ?? [] }));
  };

  const deleteMessage = (user_id: string, message_id: string) => {
    return null;
  };
  const deleteAllMessages = (user_id: string) => {
    return null;
  };
  const deleteAllUserMessages = () => {
    return null;
  };

  return (
    <MessageContext.Provider
      value={{
        messages,
        lastMessage,
        unreadMessages,
        updateMessage,
        setMessages,
        addMessage,
        addNewFriendMessage,
        deleteMessage,
        deleteAllMessages,
        deleteAllUserMessages,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
}

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (!context) throw Error("Message Context is null!");
  return context;
};
