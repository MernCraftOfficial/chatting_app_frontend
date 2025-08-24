import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// import "@/styles/sass.scss";
import { ThemeProvider } from "@/components/themeProvider";
import { QueryProvider, UserProvider } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UCHAT",
  description:
    "Chatting made easy with UCHAT. Connect with your friends, family or anyone you know across the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <UserProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <QueryProvider>{children}</QueryProvider>
          </ThemeProvider>
        </UserProvider>
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
