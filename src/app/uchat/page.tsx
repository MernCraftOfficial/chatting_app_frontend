"use client";
import { ChatArea } from "@/app/uchat/components/chatArea";
import { TabList } from "@/app/uchat/components/tabList";
import { useActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { getChatSocketInstance } from "@/lib/socket.io";
import { useEffect } from "react";

export default function UChat() {
  const chatSocket = getChatSocketInstance();
  const { activeChat } = useActiveChat();
  useEffect(() => {
    console.log(chatSocket);
    chatSocket.connect();
    chatSocket.on("connect", () => {
      console.log("connected");
    });

    chatSocket.on("userData", (data) => {
      console.log(data);
    });

    return () => {
      chatSocket.off("connect");
      chatSocket.off("userData");
    };
  }, []);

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
