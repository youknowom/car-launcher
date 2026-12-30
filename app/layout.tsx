import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarthi — Your car display, rebuilt",
  description:
    "A fast, minimal Android car launcher built for 1024×600 head units. Download Sarthi v1.0.0 and the Music companion app directly.",
  applicationName: "Sarthi",
  openGraph: {
    title: "Sarthi — Your car display, rebuilt",
    description:
      "Download Sarthi v1.0.0 for aftermarket Android car displays. Tiny footprint, zero clutter, direct APK.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
