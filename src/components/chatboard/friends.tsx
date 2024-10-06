"use client";
import * as React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SearchInput } from "./search";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { useActiveChat } from "@/custom-hooks/chatboard/useActiveChat";
import { Friend, FriendStatus } from "@/custom-hooks/chatboard/useFriends";

const friends: Friend[] = [
  {
    _id: "1",
    username: "john_doe",
    email: "john@example.com",
    profilePictureUrl: "https://example.com/profiles/john.jpg",
    status: "ACTIVE", // Assuming FriendStatus can be "online", "offline", etc.
    lastSeen: new Date("2023-09-25T12:34:56Z"),
    language: "English",
    createdAt: new Date("2021-01-15T10:00:00Z"),
    updatedAt: new Date("2023-09-25T12:34:56Z"),
    isVerified: true,
  },
  {
    _id: "2",
    username: "jane_smith",
    email: "jane@example.com",
    profilePictureUrl: "https://example.com/profiles/jane.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-24T15:20:00Z"),
    language: "English",
    createdAt: new Date("2020-05-22T14:00:00Z"),
    updatedAt: new Date("2023-09-24T15:20:00Z"),
    isVerified: false,
  },
  {
    _id: "3",
    username: "mike_brown",
    email: "mike@example.com",
    profilePictureUrl: "https://example.com/profiles/mike.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T08:15:30Z"),
    language: "Spanish",
    createdAt: new Date("2019-11-30T09:30:00Z"),
    updatedAt: new Date("2023-09-25T08:15:30Z"),
    isVerified: true,
  },
  {
    _id: "4",
    username: "sara_white",
    email: "sara@example.com",
    profilePictureUrl: "https://example.com/profiles/sara.jpg",
    status: "BUSY",
    lastSeen: new Date("2023-09-23T10:45:00Z"),
    language: "French",
    createdAt: new Date("2018-07-10T11:15:00Z"),
    updatedAt: new Date("2023-09-23T10:45:00Z"),
    isVerified: true,
  },
  {
    _id: "5",
    username: "paul_jones",
    email: "paul@example.com",
    profilePictureUrl: "https://example.com/profiles/paul.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-20T16:00:00Z"),
    language: "English",
    createdAt: new Date("2017-12-01T08:30:00Z"),
    updatedAt: new Date("2023-09-20T16:00:00Z"),
    isVerified: false,
  },
  {
    _id: "6",
    username: "linda_garcia",
    email: "linda@example.com",
    profilePictureUrl: "https://example.com/profiles/linda.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T09:30:00Z"),
    language: "English",
    createdAt: new Date("2021-02-15T10:00:00Z"),
    updatedAt: new Date("2023-09-25T09:30:00Z"),
    isVerified: true,
  },
  {
    _id: "7",
    username: "steve_clark",
    email: "steve@example.com",
    profilePictureUrl: "https://example.com/profiles/steve.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-24T14:15:00Z"),
    language: "English",
    createdAt: new Date("2020-03-12T10:00:00Z"),
    updatedAt: new Date("2023-09-24T14:15:00Z"),
    isVerified: false,
  },
  {
    _id: "8",
    username: "nina_lee",
    email: "nina@example.com",
    profilePictureUrl: "https://example.com/profiles/nina.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T11:00:00Z"),
    language: "Mandarin",
    createdAt: new Date("2019-06-10T09:00:00Z"),
    updatedAt: new Date("2023-09-25T11:00:00Z"),
    isVerified: true,
  },
  {
    _id: "9",
    username: "kim_chen",
    email: "kim@example.com",
    profilePictureUrl: "https://example.com/profiles/kim.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-23T17:30:00Z"),
    language: "Korean",
    createdAt: new Date("2018-10-05T12:00:00Z"),
    updatedAt: new Date("2023-09-23T17:30:00Z"),
    isVerified: true,
  },
  {
    _id: "10",
    username: "alex_johnson",
    email: "alex@example.com",
    profilePictureUrl: "https://example.com/profiles/alex.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T13:00:00Z"),
    language: "English",
    createdAt: new Date("2020-08-22T15:45:00Z"),
    updatedAt: new Date("2023-09-25T13:00:00Z"),
    isVerified: false,
  },
  {
    _id: "11",
    username: "julia_martinez",
    email: "julia@example.com",
    profilePictureUrl: "https://example.com/profiles/julia.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-22T14:00:00Z"),
    language: "Spanish",
    createdAt: new Date("2021-03-18T10:00:00Z"),
    updatedAt: new Date("2023-09-22T14:00:00Z"),
    isVerified: true,
  },
  {
    _id: "12",
    username: "mark_taylor",
    email: "mark@example.com",
    profilePictureUrl: "https://example.com/profiles/mark.jpg",
    status: "BUSY",
    lastSeen: new Date("2023-09-24T16:45:00Z"),
    language: "English",
    createdAt: new Date("2019-12-05T11:30:00Z"),
    updatedAt: new Date("2023-09-24T16:45:00Z"),
    isVerified: false,
  },
  {
    _id: "13",
    username: "sophie_wilson",
    email: "sophie@example.com",
    profilePictureUrl: "https://example.com/profiles/sophie.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T14:15:00Z"),
    language: "French",
    createdAt: new Date("2022-01-12T09:00:00Z"),
    updatedAt: new Date("2023-09-25T14:15:00Z"),
    isVerified: true,
  },
  {
    _id: "14",
    username: "liam_davis",
    email: "liam@example.com",
    profilePictureUrl: "https://example.com/profiles/liam.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-23T12:30:00Z"),
    language: "English",
    createdAt: new Date("2018-09-10T10:00:00Z"),
    updatedAt: new Date("2023-09-23T12:30:00Z"),
    isVerified: false,
  },
  {
    _id: "15",
    username: "ella_thompson",
    email: "ella@example.com",
    profilePictureUrl: "https://example.com/profiles/ella.jpg",
    status: "INACTIVE",
    lastSeen: new Date("2023-09-21T15:00:00Z"),
    language: "English",
    createdAt: new Date("2020-11-01T08:00:00Z"),
    updatedAt: new Date("2023-09-21T15:00:00Z"),
    isVerified: true,
  },
  {
    _id: "16",
    username: "noah_moore",
    email: "noah@example.com",
    profilePictureUrl: "https://example.com/profiles/noah.jpg",
    status: "ACTIVE",
    lastSeen: new Date("2023-09-25T10:00:00Z"),
    language: "Spanish",
    createdAt: new Date("2021-02-05T10:00:00Z"),
    updatedAt: new Date("2023-09-25T"),
    isVerified: true,
  },
];

export function FriendsList() {
  return (
    <>
      <SearchInput tab="user" />
      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        <div className="p-2">
          {friends.map((friend) => (
            <div key={friend._id}>
              <FriendBlock friend={friend} />
              <Separator />
            </div>
          ))}
        </div>
      </ScrollArea>
    </>
  );
}

export function FriendBlock({ friend }: { friend: Friend }) {
  const { setActiveChat } = useActiveChat();
  const activeFriend = {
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
      className="text-sm flex justify-between gap-2 items-center cursor-pointer p-2 chat-members-profile hover:opacity-80"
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
        <Badge className="w-full rounded-full flex justify-center items-center text-[8px]">
          99
        </Badge>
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
  username?: string;
  email?: string;
  profilePictureUrl?: string;
  status: FriendStatus;
}) {
  const badgeColor: any = {
    busy: "bg-red-500",
    active: "bg-green-500",
    inactive: "bg-yellow-500",
  };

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
          <AvatarFallback className="text-foreground">DP</AvatarFallback>
        </Avatar>
        <Badge
          className={`absolute bottom-0 right-0 h-3 w-3 z-50 rounded-full p-0 ${
            badgeColor[status?.toLocaleLowerCase()]
          }`}
        ></Badge>
      </div>

      {(username || email) && (
        <div className="user-details px-2 flex justify-center flex-col items-start gap-0 text-xs text-tertiary font-bold">
          {username && <p className="user-name inline">{username}</p>}
          {email && <p className="user-email inline">{email}</p>}
        </div>
      )}
    </div>
  );
}
