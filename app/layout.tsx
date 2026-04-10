import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://cleranoronha.com'),
  title: {
    default: "Clera Noronha - Full Stack Developer Portfolio",
    template: "%s | Clera Noronha"
  },
  description: "Full-Stack Developer specializing in modern web technologies. Building scalable, performant web applications.",
  keywords: ["portfolio", "fullstack", "developer", "nextjs", "react", "typescript", "tailwind"],
  authors: [{ name: "Clera Noronha" }],
  creator: "Clera Noronha",
  openGraph: {
    type: "website",
    locale: "en-US",
    url: "https://cleranoronha.com",
    siteName: "Clera Noronha",
    title: "Clera Noronha - Full Stack Developer",
    description: "Full-Stack Developer crafting beautiful web experiences.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Clera Noronha - Full Stack Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Clera Noronha - Full Stack Developer",
    description: "Full-Stack Developer crafting beautiful web experiences.",
    images: ["/twitter-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  verification: {
    google: "your-google-site-verification-code"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className="h-full antialiased font-sans"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white overflow-x-hidden font-sans">
        <Navbar />
        <main className="min-h-[calc(100vh-120px)] pt-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

