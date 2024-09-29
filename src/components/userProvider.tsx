"use client";
import { Provider } from "@/custom-hooks/useUser";
import { ReactNode } from "react";

export default function UserProvider({ children }: { children: ReactNode }) {
  return <Provider>{children}</Provider>;
}
