"use client";
import React from "react";
import { Button } from "../ui/button";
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
  Paperclip,
  SendHorizontal,
  ArrowLeft,
  SmilePlus,
  Mic,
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

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import { Textarea } from "../ui/textarea";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { useActiveChat } from "@/custom-hooks/chatboard/useActiveChat";
import { UChatIcon } from "../uchatIcon";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { useMessages } from "@/custom-hooks/chatboard/useMessages";

export function ChatArea() {
  const { activeChat } = useActiveChat();
  const { messages } = useMessages();

  if (!activeChat) {
    return <NoActiveChat />;
  }

  const activeMessages = messages?.[activeChat._id];

  return (
    <>
      <MenuBar />
      <section className="chat-area w-full flex">
        <ScrollArea className="h-full w-full">
          <div className="p-4 flex items-center justify-center flex-col">
            {activeMessages?.map((message) => (
              <div
                className={`message-layout ${
                  message.from !== activeChat._id
                    ? "message-to"
                    : "message-from"
                }`}
              >
                <span className="message-body block text-center text-xs">
                  {message.message}
                </span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </section>
      <section className="absolute w-full bottom-0 flex justify-center items-center">
        <MessageInput />
      </section>
    </>
  );
}

function MenuBar() {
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
            className="w-[32px] h-[32px] cursor-pointer"
            title={activeChat?.title}
            description={activeChat?.description}
            profilePictureUrl={activeChat?.profilePictureUrl}
          />
        ) : (
          <FriendAvatar
            className="w-[32px] h-[32px] cursor-pointer"
            username={activeChat?.username}
            email={activeChat?.email}
            profilePictureUrl={activeChat?.profilePictureUrl}
            status={activeChat?.status ?? "OFFLINE"}
          />
        )}
      </li>
      <li>
        <MoreOptions />
      </li>
    </ul>
  );
}

export function MoreOptions() {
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
        <DropdownMenuGroup></DropdownMenuGroup>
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

function MessageInput() {
  const { activeChat } = useActiveChat();
  const [textAreaValue, setTextAreaValue] = useState<string>("");
  const [attachment, setAttachment] = useState<string>("");
  const [recording, setRecording] = useState<string>("");
  const handleFormSumbit = (e: FormEvent) => {
    e.preventDefault();
    setTextAreaValue("");
    console.log("clicked");
  };
  const handleTextAreaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTextAreaValue(e.target.value);
  };

  return (
    <form
      id="chatForm"
      className="w-full flex justify-center items-center gap-1 p-2"
      onSubmit={handleFormSumbit}
    >
      <div className="group relative w-full flex justify-center items-center">
        <EmojiDrawer />
        <Textarea
          placeholder="Type Your Message Here..."
          className={cn(
            "rounded-full min-h-10 max-h-20 resize-y pl-10 overflow-hidden"
          )}
          value={textAreaValue}
          onChange={handleTextAreaChange}
          rows={1}
          data-gramm="true"
          data-gramm_editor="true"
          data-enable-grammarly="true"
        />
        <Label
          htmlFor="file"
          className="flex justify-center items-center cursor-pointer absolute right-2"
        >
          <Paperclip className="opacity-70 hover:opacity-100" />
          <Input type="file" id="file" className="hidden" />
        </Label>
      </div>
      {textAreaValue ? (
        <Button
          type="submit"
          variant="secondary"
          className="h-10 w-10 rounded-full p-3"
        >
          <SendHorizontal />
        </Button>
      ) : (
        <RecordingButton />
      )}
    </form>
  );
}

function NoActiveChat() {
  return (
    <section className="w-full h-full flex justify-center items-center flex-col">
      <p>
        <UChatIcon />
      </p>
      <p>No active chat</p>
    </section>
  );
}

export function EmojiDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="secondary"
          className="rounded-full p-0 absolute left-2 cursor-pointer opacity-70 hover:opacity-100"
        >
          <SmilePlus className="absolute left-0" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Move Goal</DrawerTitle>
            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
          </DrawerHeader>

          <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function RecordingButton() {
  return (
    <Button
      type="button"
      variant="secondary"
      className="h-10 w-10 rounded-full p-3"
    >
      <Mic />
    </Button>
  );
}
