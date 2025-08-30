"use client";
import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { UserPlus } from "lucide-react";
import {
  ActiveChat,
  useActiveChat,
} from "@/custom-hooks/chatboard/useActiveChat";
import { Friend, useFriends } from "@/custom-hooks/chatboard/useFriends";
import { FriendStatus, Username } from "@/types/common";
import {
  CallFrom,
  useSearch,
  UseStateProps,
} from "@/custom-hooks/chatboard/useSearch";
import { Button } from "../ui/button";
import { profileBackground } from "@/helpers/profileBackgroundColor";
import { getUserBySearchValue } from "@/helpers/userApiCalls";

export function FriendsList() {
  const { search } = useSearch();
  const { addFriend } = useFriends();
  const handleClick = (friend: Friend) => {
    if (search?.apiCall) addFriend(friend);
  };

  const friendList = search?.searchedUser;
  if (!friendList || friendList?.length === 0) {
    return <NoFriendFound searchValue={search?.searchValue ?? null} />;
  }

  return (
    <>
      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        {friendList?.map((friend: Friend) => (
          <div key={friend._id} onClick={() => handleClick(friend)}>
            <FriendBlock friend={friend} />
          </div>
        ))}

        {search.searchValue && <AdvancedSearch />}
      </ScrollArea>
    </>
  );
}

export function FriendBlock({ friend }: { friend: Friend }) {
  const { activeChat, setActiveChat } = useActiveChat();
  const activeFriend: ActiveChat = {
    _id: friend?._id,
    username: friend?.username,
    email: friend?.email,
    isGroup: false,
    status: friend?.status,
    profilePictureUrl: friend?.profilePictureUrl,
    lastSeen: friend?.lastSeen,
    language: friend?.language,
    createdAt: friend?.createdAt,
    updatedAt: friend?.updatedAt,
  };

  return (
    <div
      className={`mr-[10px] ${
        activeChat?._id === friend._id
          ? "!bg-highlight !text-highlight-foreground"
          : ""
      } text-sm flex justify-between gap-2 items-center cursor-pointer p-2 chat-members-profile hover:opacity-80 `}
      id={`member_${friend._id}`}
      onClick={() => setActiveChat(activeFriend)}
    >
      <div className="flex justify-start gap-2 items-center">
        <FriendAvatar
          username={friend?.username}
          email={friend?.email}
          profilePictureUrl={friend?.profilePictureUrl}
          status={friend?.status}
        />
      </div>
      <div className="flex justify-center items-center gap-2 rounded-full">
        {/* <Badge className="w-full rounded-full flex justify-center items-center text-[8px]">
            99
          </Badge> */}
      </div>
    </div>
  );
}

export function FriendAvatar({
  className,
  username,
  email,
  profilePictureUrl,
  status,
}: {
  className?: string;
  username?: Username;
  email?: string;
  profilePictureUrl?: string;
  status: FriendStatus;
}) {
  const badgeColor: any = {
    busy: "bg-busy",
    active: "bg-active",
    away: "bg-away",
  };

  const avatarBackground: string =
    profileBackground[username?.firstname?.charAt(0)?.toLowerCase() ?? "a"] ??
    "yellow";

  return (
    <div className="flex justify-center items-center">
      <div className="relative">
        <Avatar className={cn(className)}>
          <AvatarImage
            height={50}
            width={50}
            src={profilePictureUrl}
            alt="user profile picture"
          />
          <AvatarFallback
            className="text-foreground"
            style={{ backgroundColor: avatarBackground }}
          >
            {username?.firstname?.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <Badge
          className={`absolute bottom-0 right-0 h-3 w-3 z-50 rounded-full p-0 ${
            badgeColor[status?.toLowerCase()]
          }`}
        ></Badge>
      </div>

      {(username || email) && (
        <div className="user-details px-2 flex justify-center flex-col items-start gap-0 text-xs  font-bold">
          {username && (
            <p className="user-name inline capitalize">
              {username.firstname} {username.lastname}
            </p>
          )}
          {email && <p className="user-email inline">{email}</p>}
        </div>
      )}
    </div>
  );
}

function NoFriendFound({ searchValue }: { searchValue: string | null }) {
  const { search, setSearch } = useSearch();
  const handleButtonClick = async () => {
    const response: Friend[] = await getUserBySearchValue(searchValue);
    let apiCallFrom: Set<CallFrom> | null = null;

    if (search?.apiCallFrom) {
      apiCallFrom = search?.apiCallFrom;
      apiCallFrom.add("FRIENDS");
    } else {
      apiCallFrom = new Set();
      apiCallFrom.add("FRIENDS");
    }

    setSearch((prev: UseStateProps | null) => ({
      apiCall: true,
      apiCallFrom: apiCallFrom,
      searchValue: searchValue,
      searchedUser: response,
      searchedGroup: prev?.searchedGroup ?? [],
    }));
  };

  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100vh-160px)]">
      {searchValue &&
      (!search?.apiCall || !search?.apiCallFrom?.has("FRIENDS")) ? (
        <>
          <p>
            No Friend found with <b>"{searchValue}"</b> in your list
          </p>
          <Button onClick={handleButtonClick}>Search Globally</Button>
        </>
      ) : (
        <>
          <p>No Friend Found!</p>
        </>
      )}
    </div>
  );
}

function AdvancedSearch() {
  return (
    <div className="flex justify-center items-center">
      <p>Could not find your friend?</p>
      <Button variant="outline">Expand Your Search</Button>
    </div>
  );
}
