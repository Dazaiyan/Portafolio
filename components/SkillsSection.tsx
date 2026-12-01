"use client";

import { useLocale } from "./locale-provider";

export function SkillsSection() {
  const { content, locale } = useLocale();

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16"
    >
      <h2
        id="skills-title"
        className="text-3xl font-semibold tracking-tight text-[var(--foreground)]"
      >
        {locale === "es" ? "Habilidades técnicas" : "Technical skills"}
      </h2>
      <div className="mt-7 divide-y divide-[var(--card-border)] border-y border-[var(--card-border)]">
        {content.skills.map(({ title, items }) => (
          <div
            key={title}
            className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8 sm:py-6"
          >
            <h3 className="border-l-2 border-black pl-3 text-base font-semibold leading-6 text-[var(--foreground)] dark:border-white sm:self-start">
              {title}
            </h3>
            <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-sm leading-6 text-muted marker:text-slate-400 lg:grid-cols-2">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
