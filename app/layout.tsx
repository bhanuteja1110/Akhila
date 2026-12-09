import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, La_Belle_Aurore } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const laBelleAurore = La_Belle_Aurore({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-la-belle",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AKHILA — A World Made of Us",
  description:
    "A world that became more beautiful because you became a part of it.",
  openGraph: {
    title: "AKHILA — A World Made of Us",
    description:
      "A world that became more beautiful because you became a part of it.",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#141116",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${laBelleAurore.variable}`}
    >
      <body className="font-sans antialiased bg-midnight text-ink-light selection:bg-rose-dusty/30">
        {children}
      </body>
    </html>
  );
}
