"use client";
import { Provider as ProvideUser } from "@/custom-hooks/useUser";
import { Provider as ProvideActiveChat } from "@/custom-hooks/chatboard/useActiveChat";
import { Provider as ProvideGroups } from "@/custom-hooks/chatboard/useGroups";
import { Provider as ProvideFriends } from "@/custom-hooks/chatboard/useFriends";
import { Provider as ProviderSearch } from "@/custom-hooks/chatboard/useSearch";
import { Provider as ProviderQuery } from "@/custom-hooks/useQuery";
import { Provider as ProviderMessage } from "@/custom-hooks/chatboard/useMessages";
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
