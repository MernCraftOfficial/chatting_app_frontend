import { NavBar } from "@/components/navbar";
import { ActiveChatProvider } from "@/components/providers";
import { ReactNode } from "react";

export default function UChatLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <ActiveChatProvider>
      <NavBar />
      {children}
    </ActiveChatProvider>
  );
}
