import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { FriendStatus, RequestStatus, Username } from "@/types/common";
import userRelationApi from "@/api-calls/userRelationsApiCalls";
import { useUser } from "@/contexts/userContext";
import { toast } from "sonner";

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
  relationId?: string;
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
  findFriend: (id: string) => Friend[] | [];
  updateFriend: (unique: UniqueId, data: Partial<Friend>) => null | void;
}

export function Provider({ children }: { children: ReactNode }) {
  const [friends, setFriends] = useState<Friend[] | []>([]);
  const { user } = useUser();
  const addFriend = (friend: Friend) => {
    (async () => {
      const response = await userRelationApi.createFriendRequest(friend?._id);
      if (response.success) {
        setFriends((prev) => [
          ...(prev ?? []),
          {
            ...friend,
            requestStatus: response?.data?.status,
            requestedBy: user?._id,
            relationId: response?.data?._id,
          },
        ]);

        if (user?._id != friend?._id) {
          toast("Friend Request", {
            description: "Friend request successfully sent!",
          });
        }
      }
    })();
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
