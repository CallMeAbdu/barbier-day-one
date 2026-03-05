"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { NavLabels, NavSection } from "../languages/types";

type HeaderProps = {
  activeNav: NavSection;
  currentLanguageLabel: string;
  nextLanguageLabel: string;
  nav: NavLabels;
  ctaLabel: string;
  bookNowUrl: string;
  shopUrl: string;
  onLanguageChange: () => void;
};

export default function Header({
  activeNav,
  currentLanguageLabel,
  nextLanguageLabel,
  nav,
  ctaLabel,
  bookNowUrl,
  shopUrl,
  onLanguageChange,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktopLanguageOpen, setIsDesktopLanguageOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-black/15 bg-white/95 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-5 sm:py-4 lg:px-8">
        <div className="relative flex items-center justify-between gap-3 sm:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className="relative grid h-10 w-10 place-items-center text-black"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${
                isMobileMenuOpen ? "rotate-45" : "-translate-y-[6px]"
              }`}
            />
            <span
              className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${
                isMobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-[2px] w-5 bg-black transition-all duration-200 ${
                isMobileMenuOpen ? "-rotate-45" : "translate-y-[6px]"
              }`}
            />
          </button>

          <Link
            href="/"
            className="absolute left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center overflow-hidden"
            aria-label="Barbershop home"
            onClick={closeMobileMenu}
          >
            <Image
              src="/day-one-logo.png"
              alt="Day One logo"
              width={48}
              height={48}
              className="h-full w-full scale-110 object-contain"
              priority
            />
          </Link>

          <a
            href={bookNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 min-w-[104px] items-center justify-center rounded-full bg-black px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#272727]"
          >
            {ctaLabel}
          </a>
        </div>

        <div
          className={`overflow-hidden transition-[max-height,opacity,margin] duration-200 sm:hidden ${
            isMobileMenuOpen ? "mt-4 max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="grid gap-2 pb-2">
            <Link
              href="/"
              aria-current={activeNav === "home" ? "page" : undefined}
              onClick={closeMobileMenu}
              className={`inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black ${
                activeNav === "home" ? "bg-black text-white" : "hover:bg-black/5"
              }`}
            >
              {nav.home}
            </Link>
            <Link
              href="/services"
              aria-current={activeNav === "services" ? "page" : undefined}
              onClick={closeMobileMenu}
              className={`inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black ${
                activeNav === "services" ? "bg-black text-white" : "hover:bg-black/5"
              }`}
            >
              {nav.services}
            </Link>
            <Link
              href="/team"
              aria-current={activeNav === "team" ? "page" : undefined}
              onClick={closeMobileMenu}
              className={`inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black ${
                activeNav === "team" ? "bg-black text-white" : "hover:bg-black/5"
              }`}
            >
              {nav.team}
            </Link>
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-black/5"
            >
              {nav.shop}
            </a>
            <a
              href="https://www.instagram.com/barbierdayone/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-black/5"
            >
              Instagram
            </a>
            <button
              type="button"
              onClick={() => {
                onLanguageChange();
                closeMobileMenu();
              }}
              className="inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-black/5"
            >
              {currentLanguageLabel} -&gt; {nextLanguageLabel}
            </button>
          </nav>
        </div>

        <div className="hidden items-center gap-2 sm:grid sm:grid-cols-[1fr_auto_1fr] md:gap-3 lg:gap-4">
          <div className="flex items-center justify-start gap-2 md:gap-3 lg:gap-4">
            <Link
              href="/"
              aria-current={activeNav === "home" ? "page" : undefined}
              className={`inline-flex h-8 w-[72px] items-center justify-center text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-70 md:w-[82px] md:text-xs lg:w-[96px] lg:text-sm lg:tracking-[0.16em] ${
                activeNav === "home" ? "underline underline-offset-4" : ""
              }`}
            >
              {nav.home}
            </Link>
            <Link
              href="/services"
              aria-current={activeNav === "services" ? "page" : undefined}
              className={`inline-flex h-8 w-[72px] items-center justify-center text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-70 md:w-[82px] md:text-xs lg:w-[96px] lg:text-sm lg:tracking-[0.16em] ${
                activeNav === "services" ? "underline underline-offset-4" : ""
              }`}
            >
              {nav.services}
            </Link>
            <Link
              href="/team"
              aria-current={activeNav === "team" ? "page" : undefined}
              className={`inline-flex h-8 w-[72px] items-center justify-center text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-70 md:w-[82px] md:text-xs lg:w-[96px] lg:text-sm lg:tracking-[0.16em] ${
                activeNav === "team" ? "underline underline-offset-4" : ""
              }`}
            >
              {nav.team}
            </Link>

            <a
              href="https://www.instagram.com/barbierdayone/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-8 w-8 place-items-center text-black transition-opacity hover:opacity-70 md:h-9 md:w-9 lg:h-10 lg:w-10"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 md:h-[18px] md:w-[18px] lg:h-5 lg:w-5"
                aria-hidden="true"
              >
                <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.9 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.1a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z" />
              </svg>
            </a>
          </div>

          <Link
            href="/"
            className="mx-auto flex h-12 w-12 items-center justify-center overflow-hidden lg:h-14 lg:w-14"
            aria-label="Barbershop home"
          >
            <Image
              src="/day-one-logo.png"
              alt="Day One logo"
              width={48}
              height={48}
              className="h-full w-full scale-110 object-contain"
              priority
            />
          </Link>

          <div className="flex items-center justify-end gap-2 md:gap-3 lg:gap-4">
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-[78px] items-center justify-center text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-opacity hover:opacity-70 md:w-[88px] md:text-xs lg:w-[96px] lg:text-sm lg:tracking-[0.16em]"
            >
              {nav.shop}
            </a>

            <a
              href={bookNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-[104px] items-center justify-center rounded-full bg-black text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#272727] md:w-[116px] md:text-[11px] lg:w-[128px] lg:text-xs lg:tracking-[0.12em]"
            >
              {ctaLabel}
            </a>

            <div
              className="relative w-[104px] md:w-[112px] lg:w-[120px]"
              onMouseEnter={() => setIsDesktopLanguageOpen(true)}
              onMouseLeave={() => setIsDesktopLanguageOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsDesktopLanguageOpen((current) => !current)}
                className={`inline-flex h-8 w-full items-center justify-between border border-black/25 bg-white px-3 text-[11px] font-semibold text-black transition-[border-color,border-radius] duration-150 md:px-4 md:text-xs lg:text-sm ${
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
                  className="flex h-8 w-full items-center rounded-b-[1.35rem] border-t border-black/10 px-3 text-left text-[11px] font-semibold text-black transition-colors hover:bg-black/5 md:px-4 md:text-xs lg:text-sm"
                >
                  {nextLanguageLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
