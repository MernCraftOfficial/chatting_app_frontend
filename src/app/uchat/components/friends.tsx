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
import { FriendStatus, RequestStatus, Username } from "@/types/common";
import { useSearch } from "@/app/uchat/contexts/searchContext";
import { profileBackground } from "@/helpers/profileBackgroundColor";
import { useMessages } from "../contexts/messagesContext";
import { Check, Ellipsis, Eraser, Phone, Trash2, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/contexts/userContext";
import { chatSocket } from "@/lib/socket.io";

export function FriendsList() {
  const { search } = useSearch();
  const { friends, updateFriend, findFriend, addFriend } = useFriends();
  const { activeChat, setActiveChat } = useActiveChat();

  const handleFriendRequest = React.useCallback(
    (data: any) => {
      const friend = findFriend(data?._id);

      console.log("Friend Request", friend, friends);
      if (!friend) {
        addFriend(data);
      } else {
        updateFriend({ _id: data?._id }, { requestStatus: data?.status });
      }

      if (data?._id == activeChat?._id) {
        setActiveChat((prev) => {
          if (!prev) return prev;
          return { ...prev, requestStatus: data?.status };
        });
      }
    },
    [updateFriend, findFriend, addFriend, activeChat?._id],
  );

  React.useEffect(() => {
    const cleanerFunction = chatSocket?.onFriendRequest(handleFriendRequest);
    return () => {
      cleanerFunction();
    };
  }, [handleFriendRequest]);

  let friendList = search?.searchedUser;

  if (!search?.searchValue) {
    friendList = friends;
  }

  if (!friendList || friendList?.length === 0) {
    return <NoFriendFound searchValue={search?.searchValue ?? null} />;
  }

  return (
    <>
      <ScrollArea className="rounded-md border h-[calc(100dvh-160px)]">
        {friendList?.map((friend: Friend) => (
          <div key={friend._id}>
            <FriendBlock friend={friend} />
          </div>
        ))}
      </ScrollArea>
    </>
  );
}

export function FriendBlock({
  friend,
  search,
}: {
  friend: Friend;
  search?: boolean;
}) {
  const { activeChat, setActiveChat } = useActiveChat();
  const activeFriend: ActiveChat = {
    _id: friend?._id,
    username: friend?.username,
    email: friend?.email,
    requestStatus: friend?.requestStatus,
    requestedBy: friend?.requestedBy,
    isGroup: false,
    status: friend?.status,
    profilePictureUrl: friend?.profilePictureUrl,
    lastSeen: friend?.lastSeen,
    language: friend?.language,
    createdAt: friend?.createdAt,
    updatedAt: friend?.updatedAt,
    unreadMessages: friend?.unreadMessages,
  };

  return (
    <div
      className={`${
        activeChat?._id === friend._id
          ? "!bg-highlight !text-highlight-foreground"
          : ""
      } text-sm flex justify-between gap-2 items-center cursor-pointer p-2 chat-members-profile hover:opacity-80 `}
      id={`member_${friend._id}`}
    >
      <div
        className="flex justify-start gap-2 items-center w-full"
        onClick={!search ? () => setActiveChat(activeFriend) : () => null}
      >
        <FriendAvatar
          username={friend?.username}
          profilePictureUrl={friend?.profilePictureUrl}
          status={friend?.status}
          email={friend?.email}
        />
      </div>

      {!search && (
        <>
          {friend?.unreadMessages ? (
            <Badge className="">{friend?.unreadMessages}</Badge>
          ) : (
            ""
          )}

          {friend?.requestStatus == "accepted" && <MoreOptions />}
        </>
      )}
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
  status?: FriendStatus;
}) {
  const badgeColor: any = {
    busy: "bg-busy",
    active: "bg-active",
    away: "bg-away",
    offline: "bg-offline",
  };

  const avatarBackground: string =
    profileBackground[
      username?.firstname?.charAt(0)?.toLowerCase() ?? "default"
    ];

  return (
    <div className="flex justify-between items-center">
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
            badgeColor[status?.toLowerCase() ?? "offline"]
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
        </div>
      )}
    </div>
  );
}

function NoFriendFound({ searchValue }: { searchValue: string | null }) {
  return (
    <div className="flex flex-col justify-center gap-5 items-center p-3 text-center rounded-md border h-[calc(100dvh-160px)]">
      <p>No friend found!</p>
    </div>
  );
}

function MoreOptions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={"ghost"}
          size={"sm"}
          className="group hover:bg-transparent"
        >
          <Ellipsis className="opacity-50 group-hover:opacity-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-36" align="end" side="bottom">
        <>
          <DropdownMenuItem>
            <X className="mr-2 h-4 w-4" />
            <span>Block</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
        </>
        <DropdownMenuItem>
          <Eraser className="mr-2 h-4 w-4" />
          <span>Clear Chats</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="hover:!bg-destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Remove</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
