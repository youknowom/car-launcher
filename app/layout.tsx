import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarthi — A calmer way to drive",
  description:
    "A minimal, fast Android launcher built for 1024×600 car displays. Download Sarthi v1.0.0 and view the release history.",
  applicationName: "Sarthi",
  openGraph: {
    title: "Sarthi — A calmer way to drive",
    description:
      "Download Sarthi v1.0.0 directly for your Android car display.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
