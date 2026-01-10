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
import env from "@/lib/env";

export default function UChat() {
  const { activeChat, setActiveChat } = useActiveChat();
  const { user } = useUser();
  const { addFriend, findFriend, updateFriend } = useFriends();
  const { addMessage, updateMessageStatus } = useMessages();
  const handlePrivateMessageSent = useCallback(
    async (message: Message) => {
      //user sent message
      const friendExist = findFriend(message?.receiver);
      if (friendExist?.length === 0) {
        const response = await getUserById(message?.receiver);
        if (response.success) {
          addFriend(response.data);
        }
      }
      addMessage(message?.receiver, message);
    },
    [addFriend, addMessage, findFriend]
  );

  const handlePrivateMessageReceived = useCallback(
    async (message: Message) => {
      //user received message
      const friendExist = findFriend(message?.sender);
      if (friendExist?.length === 0) {
        const response = await getUserById(message?.sender);
        if (response.success) {
          addFriend(response.data);
        }
      }

      addMessage(message?.sender, message);
    },
    [addFriend, addMessage, findFriend]
  );

  const handleMessageStatusChange = useCallback(
    (
      receiver: string | null,
      messageStatus: MessageStatus,
      receivedAt?: string
    ) => {
      if (receiver) {
        updateMessageStatus(receiver, messageStatus, receivedAt);
      }
    },
    [updateMessageStatus]
  );

  useEffect(() => {
    chatSocket.init();
  }, []);

  useEffect(() => {
    if (user?.auth_token) {
      chatSocket.connect(user.auth_token);
    }

    return () => chatSocket.disconnect();
  }, [user?._id]);

  useEffect(() => {
    chatSocket.onPrivateMessageSent(handlePrivateMessageSent);
    chatSocket.onPrivateMessageReceived(
      handlePrivateMessageReceived,
      activeChat?._id ?? ""
    );

    return () => {
      chatSocket.offPrivateChat();
    };
  }, [handlePrivateMessageReceived, handlePrivateMessageSent, activeChat]);

  useEffect(() => {
    const cleanFriendConnect = chatSocket.onFriendConnect((data) => {
      if (user?._id != data?._id) {
        updateFriend(data?._id, { status: "active" });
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
        updateFriend(data?._id, { status: "offline" });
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
    let cleanMessageRead: any = () => null;
    if (activeChat?._id) {
      cleanMessageRead = chatSocket.markMessageAsRead(activeChat?._id);
    }

    return () => {
      cleanMessageRead();
    };
  }, [activeChat]);

  useEffect(() => {
    const cleanMessageStatusChanged = chatSocket.onMessageStatusChanged(
      handleMessageStatusChange
    );

    return () => {
      cleanMessageStatusChanged();
    };
  }, [handleMessageStatusChange]);

  return (
    <>
      <section
        className={`${
          activeChat ? "hidden" : "flex"
        } md:flex md:col-span-4 lg:col-span-3 flex flex-col gap-2`}
      >
        <TabList />
      </section>
      <section
        className={`${
          activeChat ? "flex" : "hidden"
        }  relative md:col-span-8 lg:col-span-9 md:flex flex-col border-collapse h-[inherit] border rounded-md`}
      >
        <ChatArea />
      </section>
    </>
  );
}
