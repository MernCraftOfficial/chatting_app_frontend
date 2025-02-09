"use client";
import { ChatArea } from "@/components/chatboard/chatArea";
import { TabList } from "@/components/chatboard/tabList";
import { getChatSocketInstance } from "@/lib/socket.io";
import { useEffect } from "react";

export default function UChat() {
  const chatSocket = getChatSocketInstance();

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
    <main className="grid grid-cols-1 md:grid-cols-12 p-2 gap-2 h-[calc(100vh-64px)] fixed top-[48px] w-full">
      <section className="md:col-span-4 lg:col-span-3 flex flex-col gap-2">
        <TabList />
      </section>
      <section className="hidden relative md:col-span-8 lg:col-span-9 md:flex flex-col border-collapse h-[inherit] border rounded-md">
        <ChatArea />
      </section>
    </main>
  );
}
