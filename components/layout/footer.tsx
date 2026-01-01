"use client";

import Link from "next/link";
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
import { footerNavigation } from "@/data/navigation";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "bg-[var(--neutral-950)] text-white",
        className
      )}
    >
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  "bg-[var(--burgundy-600)] group-hover:bg-[var(--burgundy-500)]",
                  "transition-colors duration-200"
                )}
              >
                <span className="text-white font-bold text-sm">SCH</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                SPEEDCUBEHUB
              </span>
            </Link>
            <p className="text-sm text-[var(--neutral-400)] mb-5 leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-2.5">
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
              SHOP
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.shop.map((link, index) => (
                <li
                  key={link.href}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm text-[var(--neutral-300)]",
                      "hover:text-white hover:ps-1",
                      "transition-all duration-200"
                    )}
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
              SUPPORT
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.support.map((link, index) => (
                <li
                  key={link.href}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${(index + 3) * 50}ms` }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm text-[var(--neutral-300)]",
                      "hover:text-white hover:ps-1",
                      "transition-all duration-200"
                    )}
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
              COMPANY
            </h3>
            <ul className="space-y-2.5">
              {footerNavigation.company.map((link, index) => (
                <li
                  key={link.href}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${(index + 6) * 50}ms` }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm text-[var(--neutral-300)]",
                      "hover:text-white hover:ps-1",
                      "transition-all duration-200"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-eyebrow text-[var(--neutral-500)] mb-4">
              CONTACT
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className={cn(
                    "flex items-center gap-2.5",
                    "text-[var(--neutral-300)] hover:text-white",
                    "transition-colors duration-200"
                  )}
                >
                  <HugeiconsIcon
                    icon={Call02Icon}
                    className="w-4 h-4 text-[var(--burgundy-400)]"
                  />
                  <span dir="ltr">{SITE_CONFIG.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className={cn(
                    "flex items-center gap-2.5",
                    "text-[var(--neutral-300)] hover:text-white",
                    "transition-colors duration-200"
                  )}
                >
                  <HugeiconsIcon
                    icon={Mail01Icon}
                    className="w-4 h-4 text-[var(--burgundy-400)]"
                  />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[var(--neutral-400)]">
                <HugeiconsIcon
                  icon={Location01Icon}
                  className="w-4 h-4 text-[var(--burgundy-400)] mt-0.5 shrink-0"
                />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="pt-3">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp?.replace(/\s/g, "")}`}
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2.5",
                    "bg-emerald-600 hover:bg-emerald-500",
                    "text-white rounded-lg",
                    "transition-all duration-200",
                    "text-sm font-medium",
                    "hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  )}
                >
                  <HugeiconsIcon icon={WhatsappIcon} className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--neutral-500)]">
              © {currentYear} SpeedCubeHub. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-[var(--neutral-500)]">
              <Link
                href="/privacy"
                className="hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link
                href="/refund"
                className="hover:text-white transition-colors duration-200"
              >
                Refund Policy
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
        "w-9 h-9 rounded-full",
        "bg-white/10 hover:bg-[var(--burgundy-600)]",
        "flex items-center justify-center",
        "transition-all duration-200",
        "hover:scale-110"
      )}
      aria-label={label}
    >
      <HugeiconsIcon icon={icon} className="w-4 h-4" />
    </a>
  );
}
