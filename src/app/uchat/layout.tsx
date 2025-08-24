import { NavBar } from "@/components/navbar";
import {
  ActiveChatProvider,
  FriendsProvider,
  GroupsProvider,
  MessageProvider,
  SearchProvider,
} from "@/components/providers";
import { ReactNode } from "react";

export default function UChatLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <FriendsProvider>
      <GroupsProvider>
        <SearchProvider>
          <ActiveChatProvider>
            <MessageProvider>
              <NavBar />
              {children}
            </MessageProvider>
          </ActiveChatProvider>
        </SearchProvider>
      </GroupsProvider>
    </FriendsProvider>
  );
}
