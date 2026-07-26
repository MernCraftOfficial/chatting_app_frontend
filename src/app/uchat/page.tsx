"use client";
import { ChatArea } from "@/app/uchat/components/chatArea";
import { TabList } from "@/app/uchat/components/tabList";
import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { useUser } from "@/contexts/userContext";
import { chatSocket } from "@/lib/socket.io";
import { useCallback, useEffect, useRef } from "react";
import { useFriends } from "./contexts/friendsContext";
import { getUserById } from "@/api-calls/userApiCalls";
import {
  Message,
  MessageStatus,
  useMessages,
} from "./contexts/messagesContext";
import messageApi from "@/api-calls/messageApiCalls";
import env from "@/lib/env";

export default function UChat() {
  const { activeChat, setActiveChat } = useActiveChat();
  const { user } = useUser();
  const { addFriend, findFriend, updateFriend, updateUnreadMessageCount } =
    useFriends();
  const { addMessage, updateMessageStatus } = useMessages();

  const handlePrivateMessage = useCallback(
    async (message: Message) => {
      const friendId =
        message?.sender == user?._id ? message?.receiver : message?.sender;
      addMessage(friendId, message);

      if (user?._id == message?.receiver) {
        messageApi.markMessagesDelivered();

        if (activeChat?._id == message?.sender) {
          messageApi.markMessagesRead(message?.sender);
        } else {
          updateUnreadMessageCount({ _id: message?.sender }, 1);
        }
      }
    },
    [
      addFriend,
      addMessage,
      updateUnreadMessageCount,
      findFriend,
      user,
      activeChat,
    ],
  );

  const handleMessageStatusChange = useCallback(
    (
      receiver: string | null,
      messageStatus: MessageStatus,
      receivedAt?: string,
    ) => {
      if (receiver) {
        updateMessageStatus(receiver, messageStatus, receivedAt);
      }
    },
    [updateMessageStatus],
  );

  useEffect(() => {
    chatSocket.init();
  }, []);

  useEffect(() => {
    if (user?.auth_token) {
      chatSocket.connect(user.auth_token);
    }

    return () => chatSocket.disconnect();
  }, [user?.auth_token]);

  useEffect(() => {
    chatSocket.onPrivateMessage(handlePrivateMessage, activeChat?._id ?? "");

    return () => {
      chatSocket.offPrivateChat();
    };
  }, [handlePrivateMessage, activeChat]);

  useEffect(() => {
    const cleanFriendConnect = chatSocket.onFriendConnect((data) => {
      if (user?._id != data?._id) {
        updateFriend({ _id: data?._id }, { status: "active" });
        setActiveChat((prev) => {
          if (prev && prev?._id === data?._id) {
            return { ...prev, status: "active" };
          }

          return prev;
        });
      }
    });

    const cleanFriendDisconnect = chatSocket.onFriendDisconnect((data) => {
      if (user?._id != data?._id) {
        updateFriend({ _id: data?._id }, { status: "offline" });
        setActiveChat((prev) => {
          if (prev && prev?._id === data?._id) {
            return { ...prev, status: "offline" };
          }

          return prev;
        });
      }
    });

    return () => {
      cleanFriendConnect();
      cleanFriendDisconnect();
    };
  }, [user, updateFriend, setActiveChat]);

  useEffect(() => {
    const cleanMessageStatusChanged = chatSocket.onMessageStatusChanged(
      handleMessageStatusChange,
    );

    return () => {
      cleanMessageStatusChanged();
    };
  }, [handleMessageStatusChange]);

  return (
    <>
      <section
        className={`${
          activeChat ? "hidden md:hidden" : "flex md:flex"
        } md:col-span-12 lg:flex lg:col-span-3 flex-col gap-2`}
      >
        <TabList />
      </section>
      <section
        className={`${
          activeChat ? "flex md:flex" : "hidden md:hidden"
        }  relative lg:flex md:col-span-12 lg:col-span-9 flex-col border-collapse h-[inherit] border rounded-md`}
      >
        <ChatArea />
      </section>
    </>
  );
}
