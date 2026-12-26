import type { Metadata } from "next";
import messages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: messages.title,
  description: messages.tagline,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
