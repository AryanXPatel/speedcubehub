import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Plus_Jakarta_Sans, Inter, Noto_Sans_Arabic, Geist_Mono } from "next/font/google";
import { locales, localeDirection, type Locale } from "@/i18n/config";
import { StoreProvider } from "@/components/providers/store-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { AuthModal } from "@/components/auth/auth-modal";
import { CartDrawer } from "@/components/cart/cart-drawer";
import "../globals.css";

// Force dynamic rendering to avoid client component serialization issues during static generation
export const dynamic = "force-dynamic";

// Display font - Modern, clean geometric sans for headings
const plusJakarta = Plus_Jakarta_Sans({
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

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages();
  const meta = messages.metadata as { title: string; description: string };

  return {
    title: meta?.title || "SpeedCubeHub | UAE's Premier Cube Store",
    description:
      meta?.description ||
      "UAE's premier destination for competition-grade speedcubes. Official GAN, MoYu, QiYi dealer. Same-day Dubai delivery.",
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
    alternates: {
      canonical: `https://speedcubehub.ae/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      title: meta?.title || "SpeedCubeHub | UAE's Premier Cube Store",
      description:
        meta?.description ||
        "UAE's premier destination for competition-grade speedcubes. Same-day Dubai delivery.",
      url: `https://speedcubehub.ae/${locale}`,
      siteName: "SpeedCubeHub",
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? "en_AE" : "ar_AE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta?.title || "SpeedCubeHub | UAE's Premier Cube Store",
      description:
        meta?.description ||
        "UAE's premier destination for competition-grade speedcubes. Same-day Dubai delivery.",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Get messages for the current locale
  const messages = await getMessages();
  const dir = localeDirection[locale as Locale];

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${plusJakarta.variable} ${inter.variable} ${notoArabic.variable} ${geistMono.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        {/* hreflang tags for SEO */}
        <link rel="alternate" hrefLang="en" href="https://speedcubehub.ae/en" />
        <link rel="alternate" hrefLang="ar" href="https://speedcubehub.ae/ar" />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://speedcubehub.ae/en"
        />
      </head>
      <body className="antialiased min-h-screen bg-background text-foreground">
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            {children}
            <AuthModal />
            <CartDrawer />
            <ToastProvider />
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
