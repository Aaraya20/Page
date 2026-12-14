import React from "react";

const DEFAULT_LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut.";

export default function PageHero({
  badge,
  title,
  description = DEFAULT_LOREM,
}) {
  return (
    <section className="relative overflow-hidden bg-[#15171b] text-white min-h-[55vh] sm:min-h-[60vh] flex flex-col justify-center pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-neutral-800/80">
      {/* Subtle background gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#111317] via-[#15171b] to-[#1d1418]" />
      <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#8e1b24]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-neutral-700/15 blur-3xl" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          {badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8e1b24]/20 border border-[#8e1b24]/40 text-rose-300 text-xs font-bold tracking-widest uppercase">
              {badge}
            </div>
          )}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}