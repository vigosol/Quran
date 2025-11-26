import { Inter, Open_Sans, DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

const hkGrotesk = localFont({
  src: "../public/fonts/HKGrotesk-Regular.woff", 
  variable: "--font-hk-grotesk",
  weight: "400",
  style: "normal",
});

export const metadata = {
  title: "Quran Academy",
  description: "Quran Academy Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${openSans.variable} ${dmSans.variable} ${hkGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
