"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  CheckCheck,
  ClockArrowUp,
  X,
  ShieldBan,
  TriangleAlert,
} from "lucide-react";
import { ScrollArea } from "../../../components/ui/scroll-area";
import {
  ActiveChat,
  useActiveChat,
} from "@/app/uchat/contexts/activeChatContext";
import { UChatIcon } from "../../../components/uchatIcon";
import {
  Attachment,
  MediaType,
  Message,
  MessageStatus,
  useMessages,
} from "@/app/uchat/contexts/messagesContext";

import { useUser } from "@/contexts/userContext";
import DateTime from "@/components/dateTime";
import MessageInput from "./MessageInput";
import MenuBar from "./MenuBar";
import Image from "next/image";
import env from "@/lib/env";
import { VideoPlayer } from "./videoPlayer";
import { File } from "./fileDisplay";
import { Audio } from "@/components/ui/audio";
import { Button } from "@/components/ui/button";
import { chatSocket } from "@/lib/socket.io";
import { useFriends } from "../contexts/friendsContext";
import messageApi from "@/api-calls/messageApiCalls";
import userRelationApi from "@/api-calls/userRelationsApiCalls";
import { useQuery } from "@/contexts/queryContext";

export function ChatArea() {
  const { activeChat, setActiveChat } = useActiveChat();
  const { friends, updateUnreadMessageCount } = useFriends();
  const { messages } = useMessages();
  const { user } = useUser();
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const activeMessages: Message[] = useMemo(() => {
    return activeChat ? (messages?.[activeChat?._id] ?? []) : [];
  }, [messages, activeChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages]);

  useEffect(() => {
    if (activeChat?._id && activeChat?.unreadMessages) {
      messageApi.markMessagesRead(activeChat?._id);
      updateUnreadMessageCount({ _id: activeChat?._id }, 0);
    }
  }, [activeChat, updateUnreadMessageCount]);

  if (!activeChat) {
    return <NoActiveChat />;
  }

  return (
    <>
      <MenuBar />
      {activeChat?.requestStatus == "accepted" ? (
        <>
          <section className="chat-area w-full flex">
            <ScrollArea className="h-full w-full">
              <div className="p-4 flex items-center justify-center flex-col">
                {activeMessages?.map((message, index, messages) => (
                  <>
                    <GroupMessageDate
                      message={message}
                      prevMessage={messages[index - 1]}
                    />
                    <div
                      className={`message-layout ${
                        message.sender == message.receiver
                          ? "message-to"
                          : message.sender !== activeChat._id
                            ? "message-to"
                            : "message-from"
                      }`}
                    >
                      <section className="message-section">
                        <div className="message-body py-2 px-3 block text-center text-xs">
                          <DisplayImageVideoFileAudio
                            messageType={message?.messageType}
                            media={message?.media}
                          />
                          <span className="md:text-md lg:text-lg xl:text-xl">
                            {message.content}
                          </span>
                        </div>
                        <div className="time-status">
                          <DisplayMessageTime date={message?.createdAt} />
                          {user?._id === message?.sender && (
                            <DisplayMessageStatus
                              messageStatus={message?.messageStatus}
                            />
                          )}
                        </div>
                      </section>
                    </div>
                  </>
                ))}
              </div>
              <div ref={bottomRef} />
            </ScrollArea>
          </section>
          <section className="absolute w-full bottom-0 flex justify-center items-center">
            <MessageInput />
          </section>
        </>
      ) : (
        <FriendRequestStatus
          activeChat={activeChat}
          setActiveChat={setActiveChat}
          userId={user?._id}
        />
      )}
    </>
  );
}

const DisplayMessageStatus = ({
  messageStatus,
}: {
  messageStatus: MessageStatus;
}) => {
  return (
    <span className="message-status">
      {messageStatus == "pending" && (
        <ClockArrowUp className="opacity-50" size={18} />
      )}
      {messageStatus == "sent" && <Check className="opacity-50" size={18} />}
      {messageStatus == "received" && (
        <CheckCheck className="opacity-50" size={18} />
      )}
      {messageStatus == "read" && (
        <CheckCheck className="text-blue-400" size={18} />
      )}
    </span>
  );
};

const DisplayMessageTime = ({ date }: { date: string }) => {
  return <DateTime className=" opacity-50" date={date} onlyTime={true} />;
};

const GroupMessageDate = ({
  message,
  prevMessage,
}: {
  message: Message;
  prevMessage: undefined | Message;
}) => {
  const { user } = useUser();
  let date = "",
    dateOnly = null,
    prevDateOnly = null;

  date = message?.createdAt;
  dateOnly = new Date(date).toDateString();

  prevDateOnly = new Date(prevMessage?.createdAt ?? "").toDateString();

  if (dateOnly === prevDateOnly) {
    return <></>;
  }

  return (
    <div className="group flex justify-center items-center text-xs opacity-50 my-2 !bg-highlight !text-highlight-foreground py-2 px-4 rounded-lg">
      <DateTime date={date} onlyDate={true} />
    </div>
  );
};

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

export function DisplayImageVideoFileAudio({
  messageType,
  media,
}: {
  messageType: string | null;
  media: MediaType | Attachment;
}) {
  const [src, setSrc] = useState(media?.url ?? "");

  useEffect(() => {
    if (media?.url) {
      setSrc(media.url);
    }
  }, [media]);

  if (messageType === "file") {
    return (
      <div className="cursor-pointer">
        <File
          href={src}
          onClick={(e) => requestFullScreen(e.currentTarget)}
          download
        />
      </div>
    );
  }

  if (messageType === "audio") {
    return (
      <div className="cursor-pointer">
        <Audio
          src={src}
          onClick={(e) => requestFullScreen(e.currentTarget)}
          controls
        />
      </div>
    );
  }

  if (messageType === "video") {
    return (
      <div className="cursor-pointer">
        <VideoPlayer
          src={src}
          onError={() => {
            setSrc(env.FALLBACK_IMAGE);
          }}
          onClick={(e) => requestFullScreen(e.currentTarget)}
          controls
        />
      </div>
    );
  }

  if (messageType === "image") {
    return (
      <div className="cursor-pointer">
        <Image
          src={src}
          alt="image"
          width="100"
          height="100"
          className="object-contain"
          onError={() => {
            setSrc(env.FALLBACK_IMAGE);
          }}
          onClick={(e) => requestFullScreen(e.currentTarget)}
        />
      </div>
    );
  }

  return null;
}

export function requestFullScreen(element: HTMLElement) {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  }
}

export function FriendRequestStatus({
  activeChat,
  setActiveChat,
  userId,
}: {
  userId?: string;
  setActiveChat: React.Dispatch<React.SetStateAction<ActiveChat | null>>;
  activeChat: ActiveChat;
}) {
  const { mandatoryCall, fullPageLoading } = useQuery();

  if (activeChat?.requestedBy == userId) {
    return (
      <section className="w-full h-full flex justify-center items-center flex-col">
        {activeChat?.requestStatus == "pending" ? (
          <TriangleAlert />
        ) : (
          <ShieldBan size={400} />
        )}

        <p>Your friend request is {activeChat?.requestStatus}</p>
      </section>
    );
  }

  if (activeChat?.requestStatus == "blocked") {
    return (
      <section className="w-full h-full flex justify-center items-center flex-col">
        <ShieldBan size={200} />
        <p>You successfully rejected the friend request.</p>
      </section>
    );
  }

  const handleFriendRequestAccept = async () => {
    if (!fullPageLoading) {
      mandatoryCall(() =>
        userRelationApi.acceptRequest({ participantId: activeChat?._id }),
      );
    }
  };

  const handleFriendRequestReject = () => {
    if (!fullPageLoading) {
      mandatoryCall(() =>
        userRelationApi.rejectRequest({ participantId: activeChat?._id }),
      );
    }
  };

  return (
    <section className="w-full h-full flex justify-center items-center flex-col gap-20">
      <div className="w-full flex justify-center gap-32 items-center">
        <Button
          variant="constructive"
          className="rounded-md w-16 h-16"
          onClick={handleFriendRequestAccept}
        >
          <Check />
        </Button>

        <Button
          variant="destructive"
          className="rounded-md w-16 h-16"
          onClick={handleFriendRequestReject}
        >
          <X />
        </Button>
      </div>
      <p>Accept friend request to continue chatting...</p>
    </section>
  );
}
