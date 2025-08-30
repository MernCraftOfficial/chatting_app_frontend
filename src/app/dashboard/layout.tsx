import { ReactNode } from "react";
export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <main className="flex flex-col items-center justify-center fixed top-[48px] w-full">
      {children}
    </main>
  );
}
