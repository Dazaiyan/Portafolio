"use client";

import { useLocale } from "./locale-provider";

export function WelcomeIntro() {
  const { content } = useLocale();

  return (
    <div
      aria-hidden="true"
      className="welcome-intro pointer-events-none fixed inset-0 z-50 grid place-items-center bg-[var(--background)] text-4xl font-semibold tracking-tight text-[var(--foreground)] motion-reduce:hidden"
    >
      {content.welcome}
    </div>
  );
}
