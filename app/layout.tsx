import type { Metadata } from "next";
import { DM_Sans, Inter, Noto_Sans_Arabic, Geist_Mono } from "next/font/google";
import "./globals.css";

// Display font - for headings and hero text
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Body font - for general text
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Arabic font - for RTL support
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Mono font - for code snippets if needed
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SpeedCubeHub | UAE's Premier Cube Store",
  description:
    "UAE's premier destination for competition-grade speedcubes. Official GAN, MoYu, QiYi dealer. Same-day Dubai delivery. 5000+ cubers served.",
  keywords: [
    "speedcube",
    "rubik's cube",
    "GAN cube",
    "MoYu",
    "QiYi",
    "UAE",
    "Dubai",
    "speedcubing",
  ],
  openGraph: {
    title: "SpeedCubeHub | UAE's Premier Cube Store",
    description:
      "UAE's premier destination for competition-grade speedcubes. Same-day Dubai delivery.",
    url: "https://speedcubehub.ae",
    siteName: "SpeedCubeHub",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpeedCubeHub | UAE's Premier Cube Store",
    description:
      "UAE's premier destination for competition-grade speedcubes. Same-day Dubai delivery.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // For now, default to LTR. In production, this would come from user preference/URL/cookie
  const locale = "en" as const;
  const dir = "ltr" as const; // Change to "rtl" for Arabic

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${dmSans.variable} ${inter.variable} ${notoArabic.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Preload critical fonts */}
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/dmsans/v15/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAop1hS2fj.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
