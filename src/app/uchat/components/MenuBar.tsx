"use client";
import React from "react";
import { Button } from "../../../components/ui/button";
import { FriendAvatar } from "./friends";
import { GroupAvatar } from "./groups";
import {
  Phone,
  Github,
  LifeBuoy,
  Trash2,
  Eraser,
  Video,
  User,
  ArrowLeft,
  EllipsisVertical,
} from "lucide-react";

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

import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";

export default function MenuBar() {
  const { activeChat, setActiveChat } = useActiveChat();
  return (
    <ul className="flex justify-between items-center border-b border-collapse py-2">
      <li className="flex justify-center items-center">
        <Button
          variant={"ghost"}
          size={"sm"}
          className="px-1 group hover:bg-transparent"
          onClick={() => setActiveChat(null)}
        >
          <ArrowLeft className="opacity-50 group-hover:opacity-100" />
        </Button>
        {activeChat?.isGroup ? (
          <GroupAvatar
            className="cursor-pointer"
            title={activeChat?.title}
            description={activeChat?.description}
            profilePictureUrl={activeChat?.profilePictureUrl}
          />
        ) : (
          <FriendAvatar
            className="cursor-pointer"
            username={activeChat?.username}
            email={activeChat?.email}
            profilePictureUrl={activeChat?.profilePictureUrl}
            status={activeChat?.status ?? "offline"}
          />
        )}
      </li>
      {activeChat?.requestStatus == "accepted" && (
        <li>
          <MoreOptions />
        </li>
      )}
    </ul>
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
          <EllipsisVertical className="opacity-50 group-hover:opacity-100" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>User Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            <span>Profile</span>
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Phone className="mr-2 h-4 w-4" />
            <span>Call</span>
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Video className="mr-2 h-4 w-4" />
            <span>Video Call</span>
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Github className="mr-2 h-4 w-4" />
          <span>GitHub</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LifeBuoy className="mr-2 h-4 w-4" />
          <span>Support</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Eraser className="mr-2 h-4 w-4" />
          <span>Clear Chats</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Remove</span>
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
