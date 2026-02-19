import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Law AI — AI-Powered Legal Companion",
  description:
    "Access to justice for all. AI-powered legal information navigator supporting SDG Goal 16. Understand Indian laws, file complaints, and get legal aid referrals.",
  keywords: [
    "legal aid",
    "consumer protection",
    "Indian law",
    "SDG 16",
    "access to justice",
    "NALSA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
