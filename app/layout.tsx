import type { Metadata } from "next";
import { profile } from "@/data/content";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AppShell } from "@/components/AppShell";
import { LocaleProvider } from "@/components/locale-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: "Juan Sebastián Daza | Software Engineer | AI Builder | AI solutions",
    template: "%s · DazaDev",
  },
  description: "Juan Sebastián Daza, software engineer and AI builder based in Dublin, Ireland. Full-stack web and mobile development, LLM integrations and IT support.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        <ThemeProvider>
          <LocaleProvider>
            <AppShell>{children}</AppShell>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
