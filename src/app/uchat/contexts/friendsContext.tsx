import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { FriendStatus, RequestStatus, Username } from "@/types/common";
import userRelationApi from "@/api-calls/userRelationsApiCalls";
import { useUser } from "@/contexts/userContext";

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
  requestedBy?: string;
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
  findFriend: (id: string) => boolean;
  updateFriend: (unique: UniqueId, data: Partial<Friend>) => null | void;
  updateUnreadMessageCount: (unique: UniqueId, count: number) => null | void;
}

export function Provider({ children }: { children: ReactNode }) {
  const [friends, setFriends] = useState<Friend[] | []>([]);
  const addFriend = useCallback((friend: Friend) => {
    setFriends((prev) => {
      const friendExist = prev?.some((fr) => friend._id === fr._id) ?? false;

      if (!friendExist) {
        return [...prev, friend];
      }

      const updatedFriends = prev?.map((fr) => {
        if (fr._id == friend?._id) {
          return { ...fr, ...friend };
        }

        return fr;
      });

      return updatedFriends;
    });
  }, []);

  const updateFriend = useCallback((unique: UniqueId, data: Partial<Friend>) => {
    const uniqueKey = Object.keys(unique)[0] as keyof Friend;
    setFriends((prev) => {
      return prev?.map((friend) => {
        if (friend?.[uniqueKey] === unique?.[uniqueKey]) {
          return { ...friend, ...data };
        }

        return friend;
      });
    });
  }, []);

  const updateUnreadMessageCount = useCallback(
    (unique: UniqueId, count: number) => {
      const uniqueKey = Object.keys(unique)[0] as keyof Friend;
      setFriends((prev) => {
        return prev?.map((friend) => {
          if (friend?.[uniqueKey] === unique?.[uniqueKey]) {
            return {
              ...friend,
              unreadMessages:
                (friend?.unreadMessages ?? 0) +
                (count == 0 ? -(friend?.unreadMessages ?? 0) : count),
            };
          }

          return friend;
        });
      });
    },
    [],
  );

  const findFriend = useCallback(
    (id: string) => {
      return friends?.some((friend) => friend._id === id) ?? false;
    },
    [friends],
  );

  useEffect(() => {
    console.log("Friend changed", friends);
  }, [friends]);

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
      const response = await userRelationApi.getFriends();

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
        updateUnreadMessageCount,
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
