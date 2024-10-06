import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { SearchInput } from "./search";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

const groups = [
  { _id: 1, name: "group name", email: "mohit@gmail.com" },
  { _id: 2, name: "group name", email: "mohit@gmail.com" },
  { _id: 3, name: "group name", email: "mohit@gmail.com" },
  { _id: 4, name: "group name", email: "mohit@gmail.com" },
  { _id: 5, name: "group name", email: "mohit@gmail.com" },
  { _id: 6, name: "group name", email: "mohit@gmail.com" },
  { _id: 7, name: "group name", email: "mohit@gmail.com" },
  { _id: 8, name: "group name", email: "mohit@gmail.com" },
  { _id: 9, name: "group name", email: "mohit@gmail.com" },
  { _id: 10, name: "group name", email: "mohit@gmail.com" },
];

export function GroupsList() {
  return (
    <>
      <SearchInput tab="group" />

      <ScrollArea className="rounded-md border h-[calc(100vh-160px)]">
        <div className="p-2">
          {groups.map((group) => (
            <div key={group._id}>
              <GroupBlock group={group} />
              <Separator />
            </div>
          ))}
        </div>
      </ScrollArea>
    </>
  );
}

export function GroupBlock({ group }: { group: any }) {
  return (
    <div
      className="text-sm flex justify-between gap-2 items-center cursor-pointer p-2 chat-groups-profile hover:opacity-80"
      id={`member_${group._id}`}
    >
      <div className="flex justify-start gap-2 items-center">
        <GroupAvatar
          title={group?.title}
          description={group?.description}
          profilePictureUrl={group?.profilePictureUrl}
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

export function GroupAvatar({
  className,
  title,
  description,
  profilePictureUrl,
}: {
  className?: string;
  title?: string;
  description?: string;
  profilePictureUrl?: string;
}) {
  return (
    <div className="flex justify-center items-center">
      <Avatar className={cn(className)}>
        <AvatarImage
          height={50}
          width={50}
          src={profilePictureUrl}
          alt="user profile picture"
        />
        <AvatarFallback className="text-foreground">DP</AvatarFallback>
      </Avatar>

      {(title || description) && (
        <div className="user-details px-2 flex justify-center flex-col items-start gap-0 text-xs text-tertiary font-bold">
          {title && <p className="user-name inline">{title}</p>}
          {description && <p className="user-email inline">{description}</p>}
        </div>
      )}
    </div>
  );
}
