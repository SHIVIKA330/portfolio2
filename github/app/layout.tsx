import type { Metadata } from "next";
import { Inter, Newsreader, IBM_Plex_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: 'Shivika Jain — Full-Stack Developer',
  description: 'CS student at GLA University. TensorFlow contributor. Building at the intersection of fintech, AI, and social impact.',
  openGraph: {
    title: 'Shivika Jain',
    description: 'Full-stack developer. Hackathon builder. TensorFlow contributor.',
    url: 'https://shivika.onrender.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${newsreader.variable} ${plexMono.variable} font-sans antialiased text-text-primary bg-bg-primary min-h-screen`}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
