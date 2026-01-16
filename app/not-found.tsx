import Link from "next/link";
import Image from "next/image";
import { Home02Icon, ShoppingBag01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export default function NotFound() {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen bg-[var(--neutral-50)]">
        <div className="min-h-screen flex flex-col">
          {/* Simple Header */}
          <header className="border-b border-[var(--neutral-200)] bg-white">
            <div className="container mx-auto px-4 py-4">
              <Link href="/en" className="inline-block">
                <Image
                  src="/logo.png"
                  alt="SpeedCubeHub"
                  width={120}
                  height={36}
                  className="h-9 w-auto"
                  priority
                />
              </Link>
            </div>
          </header>

          {/* 404 Content */}
          <main className="flex-1 flex items-center justify-center px-4 py-16">
            <div className="text-center max-w-lg mx-auto">
              {/* Cube Animation */}
              <div className="mb-8 relative">
                <div className="w-32 h-32 mx-auto relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-600)] to-[var(--brand-800)] rounded-2xl transform rotate-12 opacity-20 animate-pulse" />
                  <div className="absolute inset-2 bg-gradient-to-br from-[var(--brand-600)] to-[var(--brand-800)] rounded-xl transform -rotate-6 opacity-40" />
                  <div className="absolute inset-4 bg-gradient-to-br from-[var(--brand-600)] to-[var(--brand-800)] rounded-lg flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">404</span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--neutral-900)] mb-4 font-[family-name:var(--font-display)]">
                Page Not Found
              </h1>
              <p className="text-[var(--neutral-600)] mb-8 text-lg font-[family-name:var(--font-body)]">
                Looks like this page got scrambled! Don&apos;t worry, even the best cubers
                hit dead ends sometimes. Let&apos;s get you back on track.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/en"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--brand-600)] text-white rounded-lg font-medium hover:bg-[var(--brand-700)] transition-colors duration-200"
                >
                  <HugeiconsIcon icon={Home02Icon} className="w-5 h-5" />
                  Go to Homepage
                </Link>
                <Link
                  href="/en/shop"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[var(--neutral-900)] border border-[var(--neutral-300)] rounded-lg font-medium hover:bg-[var(--neutral-50)] transition-colors duration-200"
                >
                  <HugeiconsIcon icon={ShoppingBag01Icon} className="w-5 h-5" />
                  Browse Shop
                </Link>
              </div>

              {/* Quick Links */}
              <div className="mt-12 pt-8 border-t border-[var(--neutral-200)]">
                <p className="text-sm text-[var(--neutral-500)] mb-4">Popular destinations:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    { label: "3x3 Cubes", href: "/en/category/3x3-cubes" },
                    { label: "Smart Cubes", href: "/en/category/smart-cubes" },
                    { label: "Accessories", href: "/en/category/accessories" },
                    { label: "Contact Us", href: "/en/contact" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="px-4 py-2 text-sm bg-white border border-[var(--neutral-200)] rounded-full text-[var(--neutral-600)] hover:border-[var(--brand-600)] hover:text-[var(--brand-600)] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </main>

          {/* Simple Footer */}
          <footer className="border-t border-[var(--neutral-200)] bg-white py-6">
            <div className="container mx-auto px-4 text-center text-sm text-[var(--neutral-500)]">
              © {new Date().getFullYear()} SpeedCubeHub. All rights reserved.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
