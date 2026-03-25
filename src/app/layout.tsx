import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sortlist Partner Program — We find leads for your clients. You send the invoice.",
  description:
    "Resell done-for-you lead generation under your brand or earn 20% recurring commissions. White-label website visitor identification and outbound prospection for agencies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans font-normal text-secondary-700 bg-white leading-relaxed antialiased">
        {children}
      </body>
    </html>
  );
}
