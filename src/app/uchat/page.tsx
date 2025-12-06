"use client";
import { ChatArea } from "@/app/uchat/components/chatArea";
import { TabList } from "@/app/uchat/components/tabList";
import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { useUser } from "@/contexts/userContext";
import { chatSocket } from "@/lib/socket.io";
import { useCallback, useEffect, useRef } from "react";
import { useFriends } from "./contexts/friendsContext";
import { getUserById } from "@/api-calls/userApiCalls";
import { Message, useMessages } from "./contexts/messagesContext";

export default function UChat() {
  const { activeChat } = useActiveChat();
  const { user } = useUser();
  const { friends, addFriend, findFriend } = useFriends();
  const { messages, addMessage, updateMessage } = useMessages();
  const handlePrivateMessageSent = useCallback(
    async (message: Message) => {
      //user sent message
      const friendExist = findFriend(message?.receiver);

      console.log(friendExist, friends);
      if (friendExist?.length === 0) {
        const response = await getUserById(message?.receiver);
        if (response.success) {
          addFriend(response.data);
        }
      }
      addMessage(message?.receiver, message);
    },
    [friends, addFriend, addMessage, findFriend]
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

  const handleMessageStatusChanged = useCallback(
    async (message: Partial<Message> & { _id: string; receiver: string }) => {
      updateMessage(message?.receiver, message);
    },
    [updateMessage]
  );

  useEffect(() => {
    if (user?._id) {
      chatSocket.connect(user?._id);
    }

    return () => {
      // chatSocket.disconnect();
      chatSocket.offUserData();
    };
  }, [user?._id]);

  useEffect(() => {
    chatSocket.onPrivateMessageSent(handlePrivateMessageSent);
    chatSocket.onPrivateMessageReceived(handlePrivateMessageReceived);
    chatSocket.onMessageStatusChanged(handleMessageStatusChanged);

    return () => {
      chatSocket.offPrivateChat();
    };
  }, [
    friends,
    messages,
    handleMessageStatusChanged,
    handlePrivateMessageReceived,
    handlePrivateMessageSent,
  ]);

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
