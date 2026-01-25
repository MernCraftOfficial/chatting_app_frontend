import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { FriendStatus, RequestStatus, Username } from "@/types/common";
import { createFriend, getFriends } from "@/api-calls/userRelationsApiCalls";

const FriendContext = createContext<FriendContextProps | null>(null);

export interface Friend {
  _id: string;
  username?: Username;
  email?: string;
  profilePictureUrl?: string;
  status?: FriendStatus;
  lastSeen?: Date;
  language?: string;
  createdAt?: Date;
  updatedAt?: Date;
  isVerified?: boolean;
  userRelationId?: string;
  requestSentBy: string;
  requestStatus?: RequestStatus;
  lastMessage?: string | null;
  unreadMessages?: number;
}

type UniqueId = { [key: string]: string };
interface FriendContextProps {
  friends: Friend[] | null;
  setFriends: (friends: Friend[]) => null | void;
  addFriend: (friend: Friend) => null | void;
  removeFriend: (id: string) => null | void;
  blockFriend: (id: string) => null | void;
  findFriend: (id: string) => Friend[] | [];
  updateFriend: (unique: UniqueId, data: Partial<Friend>) => null | void;
}

export function Provider({ children }: { children: ReactNode }) {
  const [friends, setFriends] = useState<Friend[] | []>([]);
  const addFriend = (friend: Friend) => {
    (async () => {
      await createFriend(friend?._id);
    })();
    setFriends((prev) => [
      ...(prev ?? []),
      { ...friend, requestStatus: "pending" },
    ]);
  };

  const updateFriend = (unique: UniqueId, data: Partial<Friend>) => {
    const uniqueKey = Object.keys(unique)[0] as keyof Friend;
    const updatedFriends = friends.map((friend) => {
      if (friend?.[uniqueKey] === unique?.[uniqueKey]) {
        return { ...friend, ...data };
      }

      return friend;
    });

    setFriends(updatedFriends);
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
    (async () => {
      const response = await getFriends();

      if (response.success) {
        setFriends(response?.data);
      }
    })();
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
        updateFriend,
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
