import { NavBar } from "@/components/navbar";
import { ReactNode } from "react";
export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <NavBar signinButton={false} />
      <main className="flex flex-col items-center justify-center fixed top-[48px] w-full">
        {children}
      </main>
    </>
  );
}
