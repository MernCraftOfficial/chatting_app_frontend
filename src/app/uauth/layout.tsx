import { NavBar } from "@/components/navbar";
import { ReactNode } from "react";
export default function AuthLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <>
      <NavBar signinButton={false} />

      <main className="flex flex-col justify-center items-center min-h-[calc(100dvh-56px)] w-max-screen">
        {children}
      </main>
    </>
  );
}
