"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { TeamPageCopy } from "../languages/types";

type TeamBodyProps = {
  team: TeamPageCopy;
  ctaLabel: string;
};

export default function TeamBody({ team, ctaLabel }: TeamBodyProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
      <div
        className={`max-w-3xl transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
        style={{ transitionDelay: "80ms" }}
      >
        <h1 className="text-3xl font-semibold tracking-tight text-black sm:text-5xl">
          {team.heading}
        </h1>
        <p className="mt-5 text-base leading-8 text-black/75 sm:text-lg">{team.intro}</p>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        {team.members.map((member, index) => (
          <article
            key={member.name}
            className={`rounded-2xl border border-black/10 bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.05)] transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: `${180 + index * 120}ms` }}
          >
            <div className="overflow-hidden rounded-xl border border-black/10 bg-[#f2f2f2]">
              <Image
                src={member.imageSrc}
                alt={`${member.name} portrait`}
                width={600}
                height={750}
                className="h-64 w-full object-cover object-top"
              />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/55">
              {member.role}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-black">
              {member.name}
            </h2>
            <p className="mt-3 text-base leading-7 text-black/70">{member.bio}</p>
            <a
              href={member.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full bg-black text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#272727] sm:w-[160px]"
            >
              {ctaLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
