import type { Metadata } from "next";
import {
  Bebas_Neue,
  Chakra_Petch,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const chakraPetch = Chakra_Petch({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hud",
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "I-TECHNOTHON207 | The Vice City — Department of BSc-IT, Sophia College for Women (Empowered Autonomous)",
  description:
    "Official digital brochure and interactive event guide for I-TECHNOTHON207: The Vice City, the annual intercollegiate technology fest of the Department of BSc-IT at Sophia College for Women (Empowered Autonomous).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${chakraPetch.variable} ${jakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#070812] text-[#f4f7ff] selection:bg-[#ff2e93] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#00e5ff] focus:px-4 focus:py-2.5 focus:font-hud focus:text-sm focus:font-bold focus:text-[#070812] focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
