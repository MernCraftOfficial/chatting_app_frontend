import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import env from "@/lib/env";
export type MediaType = {
  url: string; // file URL
  publicId: string; // cloud storage ID
  mimeType: string; // video/mp4, image/png, etc
  size: number; // bytes
  duration: number; // seconds (audio/video)
  fileName: string;
};

export interface Attachment {
  file: File;
  messageType: MessageType;
  url: string | null;
}

export type MessageType = "text" | "image" | "video" | "file" | "audio";
export type MessageStatus = "pending" | "sent" | "received" | "read";
export interface Message {
  _id: string;
  content: string;
  media: MediaType;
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

type MessageHistory = Record<string, boolean>;

interface MessageContextProps {
  messages: MessagesByUser | null;
  messageHistory: MessageHistory;
  setMessages: (messages: MessagesByUser) => void;
  addMessage: (userId: string, message: Message) => void;
  addNewFriendMessage: (userId: string, messages: Message[]) => void;
  updateMessage: (
    userId: string,
    message: Partial<Message> & { _id: string },
  ) => void;
  updateMessageStatus: (
    userId: string,
    messageStatus: MessageStatus,
    receivedAt?: string,
  ) => void;
  deleteMessage: (user_id: string, message_id: string) => void;
  deleteAllMessages: (user_id: string) => void;
  deleteAllUserMessages: () => void;
  setMessageHistory: (messageHistory: MessageHistory) => void;
  updateMessageHistory: (userId: string, value?: boolean) => void;
}

const MessageContext = createContext<MessageContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<MessagesByUser | null>(null);
  const [messageHistory, setMessageHistory] = useState<MessageHistory>({});
  const addMessage = (userId: string, message: Message) => {
    setMessages((prev) => ({
      ...prev,
      [userId]: [...(prev?.[userId] ?? []), message],
    }));
    return;
  };

  const addNewFriendMessage = (userId: string, messages: Message[]) => {
    setMessages((prev) => ({ ...prev, [userId]: messages }));
  };

  const updateMessage = (
    userId: string,
    message: Partial<Message> & { _id: string },
  ) => {
    setMessages((prev) => {
      const updatedMessage = prev?.[userId]?.map((msg) => {
        if (msg?._id === message?._id) {
          return { ...msg, ...message };
        }
        return msg;
      });

      return { ...prev, [userId]: updatedMessage ?? [] };
    });
  };

  const updateMessageStatus = (
    userId: string,
    messageStatus: MessageStatus,
    receivedAt?: string,
  ) => {
    setMessages((prev) => {
      if (prev?.[userId]) {
        const updatedMessage = prev?.[userId]?.map((msg) => {
          if (msg?.messageStatus == "read") {
            return msg;
          }

          return {
            ...msg,
            messageStatus,
            ...(receivedAt ? { receivedAt } : {}),
          };
        });

        return { ...prev, [userId]: updatedMessage ?? [] };
      }

      return prev;
    });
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

  const updateMessageHistory = (userId: string, value: boolean = true) => {
    setMessageHistory((prev) => {
      return { ...prev, [userId]: value };
    });
  };

  return (
    <MessageContext.Provider
      value={{
        messages,
        messageHistory,
        updateMessage,
        updateMessageStatus,
        setMessages,
        addMessage,
        addNewFriendMessage,
        deleteMessage,
        deleteAllMessages,
        deleteAllUserMessages,
        setMessageHistory,
        updateMessageHistory,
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
