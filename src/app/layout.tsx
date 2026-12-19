import type { Metadata } from "next";
import { Bricolage_Grotesque, Reenie_Beanie } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/content/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const hand = Reenie_Beanie({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description:
    "Portfolio of a UI/UX and graphic designer: apps, websites, brand identities and posters.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${hand.variable} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
