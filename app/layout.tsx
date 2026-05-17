import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CRUD Application with Next.js",
  description: "Creating a simple CRUD application using Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="h-12 bg-blue-900 flex justify-center items-center gap-6 font-bold text-gray-300">
          <Link href={"/"} className="hover:text-white">Home</Link>
          <Link href={"/create"} className="hover:text-white">Create Task</Link>
        </nav>

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
