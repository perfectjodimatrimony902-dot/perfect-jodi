"use client";

import { Mail, Phone } from "lucide-react";
import { Link } from "@/lib/navigation";
import { Logo } from "./Logo";
import { useDemoState } from "@/lib/store";

export function SiteFooter() {
  const { settings } = useDemoState();
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-gold/25 bg-stone-950 text-white">
      {/* Background Image with balanced translucent shade for readability */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <img
          src="/footer-bg.jpg?v=2"
          alt="Bride and groom hands with wedding rings and bridal jewellery"
          className="h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/45 via-[#24080e]/40 to-stone-950/60" />
      </div>

      <div className="relative z-10 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
        <div className="container-page grid gap-8 py-10 md:grid-cols-4 md:py-12">
          <div className="md:col-span-1">
            <Logo inverted />
            <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-white/90">
              A Journey Towards Forever <span className="text-red-400">❤️</span>
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold tracking-widest text-gold uppercase">
              Explore
            </h4>
            <ul className="space-y-2 text-sm font-medium text-white/85">
              <li>
                <Link to="/profiles" className="transition-colors hover:text-gold">
                  Browse Profiles
                </Link>
              </li>
              <li>
                <Link to="/kundali-matching" className="transition-colors hover:text-gold">
                  Kundali & Milan
                </Link>
              </li>
              <li>
                <Link to="/membership" className="transition-colors hover:text-gold">
                  Membership
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="transition-colors hover:text-gold">
                  Success Stories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold tracking-widest text-gold uppercase">
              Company
            </h4>
            <ul className="space-y-2 text-sm font-medium text-white/85">
              <li>
                <Link to="/how-it-works" className="transition-colors hover:text-gold">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-gold">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-gold">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold tracking-widest text-gold uppercase">
              Get in Touch
            </h4>
            <ul className="space-y-2 text-sm font-medium text-white/85">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold/90" />
                <span className="truncate">{settings.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-gold/90" />
                <span>{settings.contactPhone}</span>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-gold">
                  Member Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 bg-black/15">
          <div className="container-page flex flex-col gap-1.5 py-4 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 {settings.siteName}. All rights reserved.</span>
            <span>Verified & Trusted Matrimony</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
