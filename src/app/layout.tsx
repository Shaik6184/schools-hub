import type { Metadata } from "next";
import Link from "next/link";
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

export const metadata: Metadata = {
  title: "SchoolHub",
  description: "Add and discover schools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur border-b border-gray-100 shadow-sm">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-blue-600"><path d="M12 3c-.26 0-.52.05-.76.16L2.6 7.1a1 1 0 0 0 0 1.8l8.64 3.94c.5.23 1.06.23 1.56 0L21.44 8.9a1 1 0 0 0 0-1.8l-8.64-3.94A1.98 1.98 0 0 0 12 3Zm-9 9.5a1 1 0 0 1 1.38-.92l7.62 3.48c.5.23 1.06.23 1.56 0l7.62-3.48A1 1 0 0 1 22 12.5v2.4c0 .4-.24.76-.6.92l-8.24 3.77a2.5 2.5 0 0 1-2.32 0L1.6 15.82a1 1 0 0 1-.6-.92v-2.4Z"/></svg>
              <span>SchoolHub</span>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">Home</Link>
              <Link href="/addSchool" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">Add School</Link>
              <Link href="/showSchools" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">View Schools</Link>
              <Link href="#" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">Common Admissions</Link>
              <Link href="/school-portal" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">School Portal</Link>
              <Link href="/showSchools" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">Find Schools</Link>
              <Link href="/blog" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-white hover:bg-blue-600 transition-colors">Blog</Link>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login" className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 border border-gray-200 hover:text-white hover:bg-blue-600 hover:border-transparent transition-colors">Log In</Link>
              <Link href="/signup" className="px-4 py-2 rounded-md text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors">Sign Up</Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
