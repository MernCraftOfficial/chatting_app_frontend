"use client";
import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../components/ui/avatar";
import { Badge } from "../../../components/ui/badge";
import { cn } from "@/lib/utils";
import {
  ActiveChat,
  useActiveChat,
} from "@/app/uchat/contexts/activeChatContext";
import { Friend, useFriends } from "@/app/uchat/contexts/friendsContext";
import { FriendStatus, Username } from "@/types/common";
import { useSearch } from "@/app/uchat/contexts/searchContext";
import { profileBackground } from "@/helpers/profileBackgroundColor";
import { useMessages } from "../contexts/messagesContext";

export function FriendsList() {
  const { search } = useSearch();
  const { friends } = useFriends();
  const { lastMessage } = useMessages();

  let friendList = search?.searchedUser;

  if (!search?.searchValue) {
    friendList = friends;
  }

  if (!friendList || friendList?.length === 0) {
    return <NoFriendFound searchValue={search?.searchValue ?? null} />;
  }

  return (
    <>
      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        {friendList?.map((friend: Friend) => (
          <div key={friend._id}>
            <FriendBlock
              friend={friend}
              lastMessage={lastMessage[friend._id]}
            />
          </div>
        ))}
      </ScrollArea>
    </>
  );
}

export function FriendBlock({
  friend,
  lastMessage,
  unreadMessages,
}: {
  friend: Friend;
  lastMessage?: any;
  unreadMessages?: number;
}) {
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

  console.log(lastMessage);
  return (
    <div
      className={`${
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
          profilePictureUrl={friend?.profilePictureUrl}
          status={friend?.status}
          email={friend?.email}
          lastMessage={lastMessage}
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
  lastMessage,
}: {
  className?: string;
  username?: Username;
  email?: string;
  profilePictureUrl?: string;
  status: FriendStatus;
  lastMessage?: string;
}) {
  const badgeColor: any = {
    busy: "bg-busy",
    active: "bg-active",
    away: "bg-away",
  };

  const avatarBackground: string =
    profileBackground[
      username?.firstname?.charAt(0)?.toLowerCase() ?? "default"
    ];

  return (
    <div className="flex justify-center items-center">
      <div className="relative">
        <Avatar className={cn(className)}>
          <AvatarImage
            height={40}
            width={40}
            src={profilePictureUrl}
            alt="user profile picture"
          />
          <AvatarFallback
            className="text-foreground text-xs"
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
        <div className="w-full user-details px-2 flex justify-center flex-col items-start gap-0 text-xs  font-bold">
          {username && (
            <p className="user-name inline capitalize">
              {username.firstname} {username.lastname}
            </p>
          )}
          {email && <p className="user-email inline">{email}</p>}
          {lastMessage && (
            <p className="user-last-message inline opacity-50 font-extralight truncate w-full">
              {lastMessage} dsafdasflk la;sdkf jladsk;fjas dfklasdjf ;adskjf
              adsklfj asdlk;
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function NoFriendFound({ searchValue }: { searchValue: string | null }) {
  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100vh-160px)]">
      <p>No friend found!</p>
    </div>
  );
}
