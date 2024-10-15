import { createContext, ReactNode, useContext, useState } from "react";
import { FriendStatus, Username } from "@/types/common";

const FriendContext = createContext<FriendContextProps | null>(null);

export interface Friend {
  _id: string;
  username: Username;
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
    throw new Error("Friend context is null");
  }
  return context;
};
