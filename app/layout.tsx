import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FV-Mabalot | Fresh Eggs Supplier",
    template: "%s | FV-Mabalot",
  },
  description:
    "FV-Mabalot — white and red eggs, pugo, balot, and cooking oil in Bantay, Ilocos Sur. Contact us for current pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-text">
        {children}
      </body>
    </html>
  );
}
