import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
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
  removeFriend: (id: string) => null | void;
  blockFriend: (id: string) => null | void;
  findFriend: (id: string) => Friend[] | [];
}

export function Provider({ children }: { children: ReactNode }) {
  const [friends, setFriends] = useState<Friend[] | []>([]);

  const addFriend = (friend: Friend) => {
    setFriends((prev) => [...(prev ?? []), friend]);
  };

  const findFriend = (id: string) => {
    const friendExist = friends?.filter((friend) => friend._id === id);
    return friendExist ?? [];
  };

  const removeFriend = (id: string) => {
    const friendList = friends?.filter(function (friend) {
      if (friend._id === id) {
        return false;
      }
      return true;
    });

    setFriends(friendList ?? []);
  };

  const blockFriend = () => null;

  useEffect(() => {
    // const defaultFriends =
  }, []);
  return (
    <FriendContext.Provider
      value={{
        friends,
        setFriends,
        addFriend,
        removeFriend,
        blockFriend,
        findFriend,
      }}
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
