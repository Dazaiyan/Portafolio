"use client";

import { Github, Linkedin, Instagram, Mail, ArrowUpRight, Youtube, Twitter, Phone } from "lucide-react";
import { profile } from "@/data/content";
import { useLocale } from "./locale-provider";

const socials = [
  { label: "GitHub", href: profile.github, icon: <Github className="h-5 w-5" /> },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: <Linkedin className="h-5 w-5" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dazetaa?igsh=djc3ZXg0bDhvZXBz&utm_source=qr",
    icon: <Instagram className="h-5 w-5" />,
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" /> },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCdyFfPKrKJRWCHrfRPaUJGQ", icon: <Youtube className="h-5 w-5" /> },
  { label: "X (Twitter)", href: "https://x.com/juandaza2004?s=21", icon: <Twitter className="h-5 w-5" /> },
];

export function SocialLinksSection() {
  const { locale } = useLocale();
  const links = [
    ...socials,
    { label: locale === "es" ? "Teléfono" : "Phone", href: profile.phoneHref, icon: <Phone className="h-5 w-5" /> },
  ];
  const title = locale === "es" ? "Mis redes sociales" : "Social Profiles";
  const eyebrow = locale === "es" ? "Redes" : "Social";

  return (
    <section className="border-y border-slate-200/70 bg-transparent" id="social-links">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{title}</h2>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("https:") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex items-center justify-between text-slate-900 transition hover:translate-x-1 hover:opacity-80"
            >
              <div className="flex items-center gap-3 text-lg font-medium">
                <span className="text-slate-700">{social.icon}</span>
                <span>{social.label}</span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
