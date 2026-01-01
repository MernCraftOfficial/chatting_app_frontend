"use client";
import { Provider as ProvideUser } from "@/contexts/userContext";
import { Provider as ProvideActiveChat } from "@/app/uchat/contexts/activeChatContext";
import { Provider as ProvideGroups } from "@/app/uchat/contexts/groupsContext";
import { Provider as ProvideFriends } from "@/app/uchat/contexts/friendsContext";
import { Provider as ProviderSearch } from "@/app/uchat/contexts/searchContext";
import { Provider as ProviderQuery } from "@/contexts/queryContext";
import { Provider as ProviderMessage } from "@/app/uchat/contexts/messagesContext";
import { ReactNode } from "react";

export function UserProvider({ children }: { children: ReactNode }) {
  return <ProvideUser>{children}</ProvideUser>;
}

export function ActiveChatProvider({ children }: { children: ReactNode }) {
  return <ProvideActiveChat>{children}</ProvideActiveChat>;
}

export function GroupsProvider({ children }: { children: ReactNode }) {
  return <ProvideGroups>{children}</ProvideGroups>;
}

export function FriendsProvider({ children }: { children: ReactNode }) {
  return <ProvideFriends>{children}</ProvideFriends>;
}

export function SearchProvider({ children }: { children: ReactNode }) {
  return <ProviderSearch>{children}</ProviderSearch>;
}

export function QueryProvider({ children }: { children: ReactNode }) {
  return <ProviderQuery>{children}</ProviderQuery>;
}

export function MessageProvider({ children }: { children: ReactNode }) {
  return <ProviderMessage>{children}</ProviderMessage>;
}
