import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "@/styles/globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Phone } from "lucide-react";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CannaCraft.AI",
  description:
    "AI automation platform tailored for cannabis dispensaries and growers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={`${fontSans.className} bg-slate-50 text-slate-900`}>
        {children}
        <Link
          href="tel:+10000000000"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2"
          aria-label="Call CannaCraft.AI"
        >
          <Phone className="h-6 w-6" aria-hidden="true" />
        </Link>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
