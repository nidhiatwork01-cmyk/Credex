import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SpendLogic | AI Tech Stack Audit",
  description: "Precision auditing for your AI tech stack. Stop overpaying and start optimizing with data-driven recommendations.",
  openGraph: {
    title: "SpendLogic | AI Tech Stack Audit",
    description: "Find out how much you can save on your AI tools in seconds.",
    url: "https://spendlogic.ai",
    siteName: "SpendLogic",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpendLogic | AI Tech Stack Audit",
    description: "Find out how much you can save on your AI tools in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen antialiased selection:bg-primary/30`}>
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-background to-background" />
        {children}
      </body>
    </html>
  );
}
