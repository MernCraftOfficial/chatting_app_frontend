import { createContext, ReactNode, useContext, useState } from "react";
import env from "@/lib/env";
export interface Message {
  _id: string;
  message: string;
  from: string;
  to: string;
}

export interface MessagesByUser {
  [userId: string]: Message[]; // Each userId maps to an array of messages
}

interface MessageContextProps {
  messages: MessagesByUser | null;
  setMessages: (messages: MessagesByUser) => void;
  addMessage: (user_id: string) => void;
  deleteMessage: (user_id: string, message_id: string) => void;
  deleteAllMessages: (user_id: string) => void;
  deleteAllUserMessages: () => void;
}

const MessageContext = createContext<MessageContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  let default_msg = null;
  if (env.app_env == "dev") {
    default_msg = env.default_msg;
  }

  const [messages, setMessages] = useState<MessagesByUser | null>(default_msg);
  const addMessage = (user_id: string) => {
    return null;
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
        setMessages,
        addMessage,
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
