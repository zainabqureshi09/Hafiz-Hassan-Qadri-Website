import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Hafiz Hassan | Voice of عشقِ رسول ﷺ",
  description: "Hafiz Hassan - A passionate Naat Khwaan dedicated to spreading the love of Prophet Muhammad ﷺ through soulful recitations of Hamd, Naat, and Manqabat.",
  keywords: ["Hafiz Hassan", "Naat", "Naat Khwaan", "Islamic", "Hamd", "Manqabat", "Prophet Muhammad", "Quran", "Hafiz"],
  authors: [{ name: "Hafiz Hassan" }],
  openGraph: {
    title: "Hafiz Hassan | Voice of عشقِ رسول ﷺ",
    description: "Spreading love of Prophet Muhammad ﷺ through beautiful Naats and Hamds",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
