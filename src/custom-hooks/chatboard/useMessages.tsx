import { createContext, ReactNode, useContext, useState } from "react";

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
  const [messages, setMessages] = useState<MessagesByUser | null>({
    user_123: [
      {
        _id: "648c9a17b5d9d8f001a1eaf3",
        message: "Hey, how are you?",
        from: "user_123",
        to: "user_456",
      },
      {
        _id: "648c9a17b5d9d8f001a1eaf4",
        message: "I'm good, thanks! What about you?",
        from: "user_456",
        to: "user_123",
      },
      {
        _id: "648c9a17b5d9d8f001a1eaf5",
        message: "I'm doing well. Did you finish the project?",
        from: "user_123",
        to: "user_456",
      },
      {
        _id: "648c9a17b5d9d8f001a1eaf6",
        message: "Yes, I submitted it yesterday!",
        from: "user_456",
        to: "user_123",
      },
      {
        _id: "648c9a17b5d9d8f001a1eaf7",
        message: "That's great! Let's catch up later.",
        from: "user_123",
        to: "user_456",
      },
    ],
  });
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
