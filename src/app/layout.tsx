import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Study Agent — My Study Agent (Sem 4 PWA)",
  description:
    "Autonomous study companion and offline-first PWA for BTech CSE (AIML) Sem 4.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Study Agent",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#09090B] text-white font-sans">
        {children}
      </body>
    </html>
  );
}
