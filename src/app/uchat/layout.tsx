import { NavBar } from "@/components/navbar";
import { ReactNode } from "react";

export default function UChatLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
}
