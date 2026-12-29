import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarthi — A better start to every drive",
  description: "A calm, made-for-driving home screen for aftermarket Android displays, with maps, music controls, a car clock and optional voice assistance.",
  applicationName: "Sarthi",
  openGraph: {
    title: "Sarthi — A better start to every drive",
    description: "A calm, made-for-driving home screen for aftermarket Android displays.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
