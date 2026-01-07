"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  InstagramIcon,
  FacebookIcon,
  TiktokIcon,
  NewTwitterIcon,
  WhatsappIcon,
  Call02Icon,
  Mail01Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const tNav = useTranslations("navigation");

  const shopLinks = [
    { label: tNav("shopAll"), href: "/shop" },
    { label: tNav("3x3Cubes"), href: "/category/3x3-cubes" },
    { label: tNav("bigCubes"), href: "/category/big-cubes" },
    { label: tNav("smartCubes"), href: "/category/smart-cubes" },
    { label: tNav("accessories"), href: "/category/accessories" },
    { label: tNav("bundles"), href: "/category/bundles" },
  ];

  const supportLinks = [
    { label: t("contactUs"), href: "/contact" },
    { label: t("shippingInfo"), href: "/shipping" },
    { label: t("returns"), href: "/returns" },
    { label: t("trackOrder"), href: "/track-order" },
    { label: t("faq"), href: "/faq" },
  ];

  const companyLinks = [
    { label: t("aboutUs"), href: "/about" },
    { label: t("ourStory"), href: "/our-story" },
    { label: t("wholesale"), href: "/wholesale" },
    { label: t("clubRegistration"), href: "/club" },
  ];

  return (
    <footer
      className={cn(
        "bg-[var(--neutral-900)] text-white",
        className
      )}
    >
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-5 group">
              {/* Logo - Inverted for dark background */}
              <div className="relative h-9 w-auto">
                <Image
                  src="/logo.png"
                  alt="SpeedCubeHub"
                  width={120}
                  height={36}
                  className="h-9 w-auto object-contain brightness-0 invert transition-opacity duration-300 group-hover:opacity-80"
                />
              </div>
            </Link>
            <p className="text-sm text-[var(--neutral-400)] mb-5 leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-2">
              <SocialLink
                href={`https://instagram.com/${SITE_CONFIG.social.instagram}`}
                icon={InstagramIcon}
                label="Instagram"
              />
              <SocialLink
                href={`https://facebook.com/${SITE_CONFIG.social.facebook}`}
                icon={FacebookIcon}
                label="Facebook"
              />
              <SocialLink
                href={`https://twitter.com/${SITE_CONFIG.social.twitter}`}
                icon={NewTwitterIcon}
                label="Twitter"
              />
              <SocialLink
                href={`https://tiktok.com/${SITE_CONFIG.social.tiktok}`}
                icon={TiktokIcon}
                label="TikTok"
              />
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-eyebrow text-[var(--neutral-500)] mb-4">
              {t("shop")}
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--neutral-400)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-eyebrow text-[var(--neutral-500)] mb-4">
              {t("support")}
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--neutral-400)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-eyebrow text-[var(--neutral-500)] mb-4">
              {t("company")}
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--neutral-400)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-eyebrow text-[var(--neutral-500)] mb-4">
              {t("contact")}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-2.5 text-[var(--neutral-400)] hover:text-white transition-colors duration-200"
                >
                  <HugeiconsIcon
                    icon={Call02Icon}
                    className="w-4 h-4 text-[var(--brand-400)]"
                  />
                  <span dir="ltr">{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 text-[var(--neutral-400)] hover:text-white transition-colors duration-200"
                >
                  <HugeiconsIcon
                    icon={Mail01Icon}
                    className="w-4 h-4 text-[var(--brand-400)]"
                  />
                  <span dir="ltr">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[var(--neutral-500)]">
                <HugeiconsIcon
                  icon={Location01Icon}
                  className="w-4 h-4 text-[var(--brand-400)] mt-0.5 shrink-0"
                />
                <span className="text-[var(--neutral-400)]">{SITE_CONFIG.address}</span>
              </li>
              <li className="pt-2">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp?.replace(/\s/g, "")}`}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2.5",
                    "bg-[#25D366] hover:bg-[#20bd5a]",
                    "text-white rounded-lg",
                    "transition-all duration-200",
                    "text-sm font-medium",
                    "hover:shadow-lg hover:shadow-[#25D366]/20"
                  )}
                >
                  <HugeiconsIcon icon={WhatsappIcon} className="w-4 h-4" />
                  {t("whatsappUs")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[var(--neutral-500)]">
              {t("copyright", { year: currentYear })}
            </p>
            <div className="flex items-center gap-5 text-xs text-[var(--neutral-500)]">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors duration-200"
              >
                {t("privacyPolicy")}
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors duration-200"
              >
                {t("termsOfService")}
              </Link>
              <Link
                href="/refund"
                className="hover:text-white transition-colors duration-200"
              >
                {t("refundPolicy")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: typeof InstagramIcon;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "w-8 h-8 rounded-lg",
        "bg-white/10 hover:bg-[var(--brand-600)]",
        "flex items-center justify-center",
        "transition-all duration-200"
      )}
      aria-label={label}
    >
      <HugeiconsIcon icon={icon} className="w-4 h-4" />
    </a>
  );
}
