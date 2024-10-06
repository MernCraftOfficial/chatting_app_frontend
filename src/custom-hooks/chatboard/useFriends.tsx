import { createContext, ReactNode, useContext, useState } from "react";

export type FriendStatus = "ACTIVE" | "BUSY" | "INACTIVE";

export interface Friend {
  _id: string;
  username: string;
  email: string;
  profilePictureUrl: string;
  status: FriendStatus;
  lastSeen: Date;
  language: string;
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean;
}

interface FriendContextProps {
  friends: Friend[] | null;
  setFriends: (friends: Friend[]) => null | void;
  addFriend: (friend: Friend) => null | void;
  removeFriend: (id: String) => null | void;
  blockFriend: (id: String) => null | void;
}

const FriendContext = createContext<FriendContextProps | null>(null);

export function Provider({ children }: { children: ReactNode }) {
  const [friends, setFriends] = useState<Friend[] | null>(null);

  const addFriend = () => null;
  const removeFriend = () => null;
  const blockFriend = () => null;
  return (
    <FriendContext.Provider
      value={{ friends, setFriends, addFriend, removeFriend, blockFriend }}
    >
      {children}
    </FriendContext.Provider>
  );
}

export const useFriends = () => {
  const context = useContext(FriendContext);
  if (!context) {
    throw new Error("Context is null");
  }

  return context;
};
