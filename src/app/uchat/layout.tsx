import {
  ActiveChatProvider,
  FriendsProvider,
  GroupsProvider,
  MessageProvider,
  SearchProvider,
} from "@/components/providers";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { NavBar } from "@/components/navbar";

export const metadata: Metadata = {
  title: "UCHAT",
  description:
    "Chatting made easy with UCHAT. Connect with your friends, family or anyone you know across the world.",
};

export default function UChatLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <NavBar signinButton={false} />
      <main className="grid grid-cols-1 md:grid-cols-12 p-2 gap-2 h-[calc(100dvh-64px)] fixed top-[48px] w-full">
        <FriendsProvider>
          <GroupsProvider>
            <SearchProvider>
              <MessageProvider>
                <ActiveChatProvider>{children}</ActiveChatProvider>
              </MessageProvider>
            </SearchProvider>
          </GroupsProvider>
        </FriendsProvider>
      </main>
    </>
  );
}
