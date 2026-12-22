import type { Metadata } from "next";
import "./globals.css";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://cymone-404.vercel.app"
  ),
  title: "Simon Onyango Oluoch | Full Stack Developer & Creative Designer",
  description:
    "Portfolio of Simon Onyango Oluoch (Cymone06) — Full Stack Developer & Creative Designer based in Kisumu, Kenya. Building fast, expressive, user-centered digital experiences.",
  keywords: [
    "Simon Onyango Oluoch",
    "Cymone06",
    "Full Stack Developer",
    "Creative Designer",
    "Kisumu",
    "Kenya",
    "Next.js",
    "React",
    "Aura Digital Hub",
  ],
  openGraph: {
    title: "Simon Onyango Oluoch | Full Stack Developer & Creative Designer",
    description:
      "Full Stack Developer & Creative Designer based in Kisumu, Kenya. Building clean, purposeful digital products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simon Onyango Oluoch | Full Stack Developer & Creative Designer",
    description:
      "Full Stack Developer & Creative Designer based in Kisumu, Kenya.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-950 dark:bg-[#09090b] dark:text-[#fafafa] selection:bg-zinc-300 dark:selection:bg-zinc-700">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
