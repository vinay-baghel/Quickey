import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Quickey – Smart Tools for Everyday Work",
    template: "%s | Quickey",
  },
  description:
    "Quickey brings AI-powered tools and everyday utilities together. Generate emails, create invoices, manage expenses, summarize text and simplify your daily tasks.",
  applicationName: "Quickey",
  keywords: [
    "Quickey",
    "AI tools",
    "AI productivity platform",
    "Invoice Generator",
    "AI Email Generator",
    "AI Text Summarizer",
    "Expense Tracker",
    "Payment Reminder Generator",
    "Mind Map Generator",
    "Calorie Calculator",
    "Online productivity tools",
  ],
  openGraph: {
    title: "Quickey – Smart Tools for Everyday Work",
    description:
      "One platform for AI-powered productivity tools and everyday solutions.",
    siteName: "Quickey",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quickey – Smart Tools for Everyday Work",
    description:
      "AI-powered tools and everyday utilities to make your work easier.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        inter.variable,
        geistMono.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}