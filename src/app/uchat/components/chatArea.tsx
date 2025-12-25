"use client";
import React, { useEffect, useMemo, useRef } from "react";
import { Check, CheckCheck, ClockArrowUp } from "lucide-react";
import { ScrollArea } from "../../../components/ui/scroll-area";
import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { UChatIcon } from "../../../components/uchatIcon";
import {
  Message,
  MessageStatus,
  useMessages,
} from "@/app/uchat/contexts/messagesContext";

import { useUser } from "@/contexts/userContext";
import DateTime from "@/components/DateTime";
import MessageInput from "./MessageInput";
import MenuBar from "./MenuBar";

export function ChatArea() {
  const { activeChat } = useActiveChat();
  const { messages } = useMessages();
  const { user } = useUser();
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const activeMessages: Message[] = useMemo(() => {
    return activeChat ? messages?.[activeChat?._id] ?? [] : [];
  }, [messages, activeChat]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages]);

  if (!activeChat) {
    return <NoActiveChat />;
  }

  return (
    <>
      <MenuBar />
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
                    <div className="message-body block text-center text-xs">
                      <span>{message.content}</span>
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
