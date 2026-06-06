import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Event Manager - Discover & Register for Events",
  description:
    "A modern event management platform where you can discover amazing events, register for them, and track your registrations in one place.",
  keywords: "events, registration, community, discover",
  authors: [{ name: "Event Manager Team" }],
  openGraph: {
    title: "Event Manager",
    description: "Discover and register for amazing events",
    url: "https://event-manager.example.com",
    siteName: "Event Manager",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
