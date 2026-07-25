"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/themeProvider";
import { QueryProvider, UserProvider } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { FullPageLoader } from "@/components/fullPageLoader";

const inter = Inter({ subsets: ["latin"] });

/** Load the Google Identity Services script early so the OAuth button is instant.
 *  `onload` fires synchronously when the stub script is ready.
 *  @react-oauth/google also handles loading; this pre-call avoids any FOUC. */
declare global {
  interface Window {
    google?: {
      accounts: { id: { initialize: Function; renderButton: Function } };
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          src="https://accounts.google.com/gsi/client"
          async
          defer
          // strategy="beforeInteractive"
        />
      </head>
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
