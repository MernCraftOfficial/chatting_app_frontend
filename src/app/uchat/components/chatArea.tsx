"use client";
import React, { useState } from "react";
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
  SendHorizontal,
  ArrowLeft,
  SmilePlus,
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

import { ScrollArea } from "../../../components/ui/scroll-area";
import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { UChatIcon } from "../../../components/uchatIcon";
import { useMessages } from "@/app/uchat/contexts/messagesContext";
import { AudioPlayer, Recording, RecordingButton } from "./audioRecording";
import { TextAreaInput } from "./textAreaInput";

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
  const [sendMessage, setSendMessage] = useState(false);
  const [textAreaValue, setTextAreaValue] = useState<string>("");
  const [attachment, setAttachment] = useState<string>("");
  const [recording, setRecording] = useState<boolean>(false);
  const handleFormSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    reset();
    console.log("clicked");
  };

  const reset = () => {
    setTextAreaValue("");
    setAttachment("");
    setRecording(false);
    setSendMessage(false);
  };

  return (
    <section className="w-full flex flex-col justify-center items-center">
      {recording && <AudioPlayer />}

      <form
        id="chatForm"
        className="w-full flex justify-center items-center gap-1 p-2"
        onSubmit={handleFormSumbit}
      >
        {recording && <Recording recording={recording} reset={reset} />}
        {!recording && (
          <TextAreaInput
            textAreaValue={textAreaValue}
            setTextAreaValue={setTextAreaValue}
            attachment={attachment}
            setAttachment={setAttachment}
            setSendMessage={setSendMessage}
          />
        )}

        {sendMessage ? (
          <Button
            type="submit"
            variant="secondary"
            className="h-10 w-10 rounded-full p-3"
            onClick={() => reset()}
          >
            <SendHorizontal />
          </Button>
        ) : (
          <RecordingButton
            setRecording={setRecording}
            setSendMessage={setSendMessage}
          />
        )}
      </form>
    </section>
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
