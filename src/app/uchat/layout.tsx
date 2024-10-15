import { NavBar } from "@/components/navbar";
import {
  ActiveChatProvider,
  FriendsProvider,
  GroupsProvider,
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
            <NavBar />
            {children}
          </ActiveChatProvider>
        </SearchProvider>
      </GroupsProvider>
    </FriendsProvider>
  );
}
