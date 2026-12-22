import type { Metadata } from "next";
import { EB_Garamond, Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import MenuProvider from "./components/MenuProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pretendard = localFont({
  src: "./fonts/PretendardVariable.ttf",
  variable: "--font-pretendard",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "KIMPECO — Customized Creative Studio",
  description:
    "KIMPECO is a one-person design studio crafting brand, web and print for businesses big and small.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${garamond.variable} ${geistMono.variable} ${pretendard.variable} antialiased`}
    >
      <body>
        <MenuProvider>{children}</MenuProvider>
      </body>
    </html>
  );
}
