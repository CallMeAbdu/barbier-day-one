"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { NavLabels, NavSection } from "../languages/types";

type FooterProps = {
  activeNav: NavSection;
  nav: NavLabels;
  locationLabel: string;
  locationAddress: string;
  copyrightText: string;
  ctaLabel: string;
  currentLanguageLabel: string;
  nextLanguageLabel: string;
  instagramUrl: string;
  shopUrl: string;
  bookNowUrl: string;
  onLanguageChange: () => void;
};

export default function Footer({
  activeNav,
  nav,
  locationLabel,
  locationAddress,
  copyrightText,
  ctaLabel,
  currentLanguageLabel,
  nextLanguageLabel,
  instagramUrl,
  shopUrl,
  bookNowUrl,
  onLanguageChange,
}: FooterProps) {
  const [isDesktopLanguageOpen, setIsDesktopLanguageOpen] = useState(false);

  return (
    <footer className="border-t border-black/10 bg-white px-6 py-12 text-black sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-12 text-center lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:text-left">
        <div className="mx-auto lg:mx-0">
          <p className="text-2xl font-semibold tracking-tight text-black">{locationLabel}</p>
          <p className="mt-3 max-w-sm text-base leading-8 text-black/75">{locationAddress}</p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-black transition-opacity hover:opacity-70"
          >
            Instagram
          </a>
        </div>

        <div className="flex flex-col items-center justify-center gap-5">
          <Link href="/" aria-label="Back to home">
            <Image
              src="/day-one-logo.png"
              alt="Day One logo"
              width={170}
              height={170}
              className="h-[140px] w-[140px] object-contain sm:h-[170px] sm:w-[170px]"
            />
          </Link>
          <p className="text-center text-sm font-medium text-black/65">{copyrightText}</p>
        </div>

        <div className="flex flex-col items-center justify-self-center lg:justify-self-end">
          <div className="flex flex-wrap justify-center gap-3 lg:justify-end">
            <Link
              href="/"
              className={`inline-flex h-10 min-w-[98px] items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:min-w-[110px] sm:px-5 ${
                activeNav === "home"
                  ? "border-black text-black"
                  : "border-black/20 text-black hover:bg-black/5"
              }`}
            >
              {nav.home}
            </Link>
            <Link
              href="/services"
              className={`inline-flex h-10 min-w-[98px] items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:min-w-[110px] sm:px-5 ${
                activeNav === "services"
                  ? "border-black text-black"
                  : "border-black/20 text-black hover:bg-black/5"
              }`}
            >
              {nav.services}
            </Link>
            <Link
              href="/team"
              className={`inline-flex h-10 min-w-[98px] items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:min-w-[110px] sm:px-5 ${
                activeNav === "team"
                  ? "border-black text-black"
                  : "border-black/20 text-black hover:bg-black/5"
              }`}
            >
              {nav.team}
            </Link>
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 min-w-[98px] items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-black/5 sm:min-w-[110px] sm:px-5"
            >
              {nav.shop}
            </a>
            <a
              href={bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 min-w-[170px] items-center justify-center rounded-full bg-black px-6 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#262626] sm:min-w-[180px]"
            >
              {ctaLabel}
            </a>
          </div>

          <button
            type="button"
            onClick={onLanguageChange}
            className="mt-5 inline-flex h-10 min-w-[170px] items-center justify-center rounded-full border border-black/25 px-5 text-sm font-semibold text-black transition-colors hover:bg-black/5 lg:hidden"
          >
            {currentLanguageLabel} -&gt; {nextLanguageLabel}
          </button>

          <div
            className="relative mt-5 hidden w-[150px] lg:ml-auto lg:block"
            onMouseEnter={() => setIsDesktopLanguageOpen(true)}
            onMouseLeave={() => setIsDesktopLanguageOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsDesktopLanguageOpen((current) => !current)}
              className={`inline-flex h-9 w-full items-center justify-between border border-black/25 bg-white px-4 text-sm font-semibold text-black transition-[border-color,border-radius] duration-150 ${
                isDesktopLanguageOpen
                  ? "rounded-t-[1.35rem] rounded-b-none border-b-transparent"
                  : "rounded-[1.35rem]"
              }`}
              aria-haspopup="true"
              aria-expanded={isDesktopLanguageOpen}
            >
              {currentLanguageLabel}
              <span
                className={`text-[10px] transition-transform ${
                  isDesktopLanguageOpen ? "rotate-180" : ""
                }`}
              >
                v
              </span>
            </button>
            <div
              className={`absolute left-0 top-[calc(100%-1px)] z-40 w-full overflow-hidden rounded-b-[1.35rem] border border-t-0 border-black/25 bg-white transition-all duration-150 ${
                isDesktopLanguageOpen
                  ? "visible pointer-events-auto opacity-100"
                  : "invisible pointer-events-none opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onLanguageChange();
                  setIsDesktopLanguageOpen(false);
                }}
                className="flex h-9 w-full items-center rounded-b-[1.35rem] border-t border-black/10 px-4 text-left text-sm font-semibold text-black transition-colors hover:bg-black/5"
              >
                {nextLanguageLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
