import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/header";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Auster GRC Solutions",
  icons: {
    icon: { url: "/imgs/Logo.png", type: "image/png" },
    shortcut: "/imgs/Logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body
        className={`${montserrat.variable} font-sans bg-branco-institucional text-grafite`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
