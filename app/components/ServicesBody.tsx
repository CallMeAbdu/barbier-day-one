"use client";

import { useEffect, useState } from "react";

import type { ServicesPageCopy } from "../languages/types";

type ServicesBodyProps = {
  services: ServicesPageCopy;
  ctaLabel: string;
};

export default function ServicesBody({ services, ctaLabel }: ServicesBodyProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="mx-auto min-h-screen w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div
        className={`max-w-4xl transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
        style={{ transitionDelay: "80ms" }}
      >
        <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-6xl">
          {services.heading}
        </h1>
        <p className="mt-5 text-base leading-8 text-black/75 sm:mt-6 sm:text-xl">
          {services.intro}
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
        {services.items.map((item, index) => (
          <article
            key={item.title}
            className={`flex min-h-[300px] flex-col rounded-3xl border border-black/10 bg-white p-6 shadow-[0_10px_28px_rgba(0,0,0,0.06)] transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[360px] sm:p-8 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `${180 + index * 120}ms` }}
          >
            <h2 className="text-2xl font-semibold leading-tight text-black sm:text-3xl">
              {item.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-black/70">
              {item.description}
            </p>
            <a
              href="https://barbierdayone.setmore.com/book"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-black text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#272727] sm:mt-auto sm:w-[180px]"
            >
              {ctaLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
