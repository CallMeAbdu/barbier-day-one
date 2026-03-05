"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { BodyCopy, MapCopy, ReviewsCopy } from "../languages/types";

type BodyProps = {
  body: BodyCopy;
  reviews: ReviewsCopy;
  map: MapCopy;
  ctaLabel: string;
};

export default function Body({ body, reviews, map, ctaLabel }: BodyProps) {
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [isReviewsVisible, setIsReviewsVisible] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isMapIframeLoaded, setIsMapIframeLoaded] = useState(false);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const reviewsBlockRef = useRef<HTMLElement>(null);
  const mapBlockRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTextVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    if (textBlockRef.current) {
      observer.observe(textBlockRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsMapVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    if (mapBlockRef.current) {
      observer.observe(mapBlockRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsReviewsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    if (reviewsBlockRef.current) {
      observer.observe(reviewsBlockRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative w-full">
        <Image
          src="/hero.png"
          alt="Barbershop interior"
          width={1920}
          height={1080}
          className="block h-auto w-full"
          priority
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/45"
          aria-hidden="true"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 px-4 text-center sm:gap-8 sm:px-6">
          <h1 className="max-w-4xl text-2xl font-semibold tracking-tight text-white drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)] sm:text-5xl md:text-6xl">
            {body.heading}
          </h1>
          <a
            href="https://barbierdayone.setmore.com/book"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-[220px] items-center justify-center rounded-full border-2 border-white bg-white/95 text-sm font-bold uppercase tracking-[0.14em] text-black shadow-[0_12px_40px_rgba(0,0,0,0.3)] transition-transform hover:scale-[1.03] sm:h-16 sm:w-[280px] sm:text-xl"
          >
            {ctaLabel}
          </a>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div
          ref={textBlockRef}
          className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isTextVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-black sm:text-4xl">
            {body.sectionTitle}
          </h2>
          <p className="max-w-3xl text-base leading-8 text-black/75 sm:text-lg">
            {body.paragraphOne}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-black/75 sm:text-lg">
            {body.paragraphTwo}
          </p>
        </div>
      </section>

      <section
        ref={reviewsBlockRef}
        className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <h2
          className={`text-2xl font-semibold tracking-tight text-black transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-3xl ${
            isReviewsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {reviews.heading}
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reviews.items.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={`rounded-2xl border border-black/10 bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.05)] transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isReviewsVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${120 + index * 120}ms` }}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <h3 className="text-base font-semibold text-black">{testimonial.name}</h3>
                <p className="text-xs font-medium text-black/55">{testimonial.period}</p>
              </div>
              <p className="mt-2 text-sm tracking-[0.18em] text-black">{"\u2605\u2605\u2605\u2605\u2605"}</p>
              <p className="mt-3 text-sm leading-7 text-black/75">{testimonial.review}</p>
            </article>
          ))}
        </div>

        <a
          href="https://barbierdayone.setmore.com/reviews?sortBy=highestRated"
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 inline-flex h-10 items-center justify-center rounded-full border border-black/20 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-black transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-black hover:text-white ${
            isReviewsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "520ms" }}
        >
          {reviews.ctaLabel}
        </a>
      </section>

      <section
        ref={mapBlockRef}
        className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <h2
          className={`text-2xl font-semibold tracking-tight text-black transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-3xl ${
            isMapVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {map.heading}
        </h2>
        <p
          className={`mt-3 text-sm leading-7 text-black/65 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-base ${
            isMapVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          {map.address}
        </p>
        <div
          className={`mt-6 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.05)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMapVisible && isMapIframeLoaded
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "180ms" }}
        >
          <iframe
            src="https://www.google.com/maps?q=554%20Chemin%20De%20Saint-Jean%2C%20La%20Prairie%2C%20Quebec&output=embed"
            title="Barbier Day One location map"
            className="h-[320px] w-full border-0 sm:h-[420px]"
            loading="eager"
            onLoad={() => setIsMapIframeLoaded(true)}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

