import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingParticles from "@/components/FloatingParticles";
import { Toaster } from "react-hot-toast";
import AuthProvider from "@/components/AuthProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  title: {
    default: "TrendingBlog - Modern Professional Blog Platform",
    template: "%s | TrendingBlog"
  },
  description:
    "The most advanced and professional blogging platform with cutting-edge features, beautiful animations, and modern design. Share your stories with the world.",
  keywords: ["blog", "blogging platform", "modern blog", "Next.js blog", "professional blogging", "content creation"],
  authors: [{ name: "TrendingBlog Team" }],
  creator: "TrendingBlog",
  publisher: "TrendingBlog",
  metadataBase: new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "TrendingBlog - Modern Professional Blog Platform",
    description: "The most advanced and professional blogging platform with cutting-edge features, beautiful animations, and modern design.",
    siteName: "TrendingBlog",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TrendingBlog - Modern Blog Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TrendingBlog - Modern Professional Blog Platform",
    description: "The most advanced and professional blogging platform with cutting-edge features, beautiful animations, and modern design.",
    images: ["/og-image.jpg"],
    creator: "@trendingblog",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <AuthProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <FloatingParticles />
            <Navbar />
            <main className="min-h-screen pt-16 md:pt-20">{children}</main>
            <Footer />
            <Toaster position="top-right" />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
