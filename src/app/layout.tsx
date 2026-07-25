import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import { LayoutShell } from "@/components/layout/LayoutShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KimSafety Kenya | Your Trusted Safety Equipment Partner",
  description:
    "Premium safety equipment and PPE across all 47 counties in Kenya. Shop safety helmets, gloves, fire safety, first aid, and workplace safety products online.",
  keywords: [
    "safety equipment Kenya",
    "PPE Kenya",
    "workplace safety",
    "KimSafety",
    "safety helmets Kenya",
    "fire safety equipment",
    "first aid Kenya",
    "industrial safety Kenya",
  ],
  authors: [{ name: "KimSafety Kenya" }],
  icons: {
    icon: "/afya-logo.png",
  },
  openGraph: {
    title: "KimSafety Kenya - Your Trusted Safety Equipment Partner",
    description:
      "Premium safety equipment and PPE delivered across all 47 counties in Kenya.",
    type: "website",
    siteName: "KimSafety Kenya",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          <LayoutShell>{children}</LayoutShell>
          <Toaster position="top-right" richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
