
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const montage = localFont({
  src: "./fonts/MontageSerifFont-Regular.ttf",
  variable: "--font-montage",
});

export const metadata: Metadata = {
  title: "MYTHOS",
  description: "Gods. Heroes. Monsters. Stories that shaped the ancient world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montage.variable}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
