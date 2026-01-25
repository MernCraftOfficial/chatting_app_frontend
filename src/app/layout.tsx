"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/themeProvider";
import { QueryProvider, UserProvider } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { FullPageLoader } from "@/components/fullPageLoader";

const inter = Inter({ subsets: ["latin"] });
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <QueryProvider>
          <UserProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
              {children}
            </ThemeProvider>
          </UserProvider>
          <FullPageLoader />
        </QueryProvider>
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
