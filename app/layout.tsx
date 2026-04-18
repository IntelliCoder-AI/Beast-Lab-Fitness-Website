import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Beast Lab | Engineered Bodies. Elevated Performance.",
  description:
    "Premium fitness platform offering science-backed training programs for strength, fat loss, hypertrophy, and personal coaching. Transform your body with luxury-level guidance.",
  keywords: [
    "fitness",
    "training",
    "strength",
    "premium",
    "coaching",
    "transformation",
  ],
  openGraph: {
    title: "Beast Lab | Engineered Bodies. Elevated Performance.",
    description:
      "Premium fitness platform offering science-backed training programs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
