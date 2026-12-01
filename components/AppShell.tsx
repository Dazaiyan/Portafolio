import { Header } from "./Header";
import { Footer } from "./Footer";
import { WelcomeIntro } from "./WelcomeIntro";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)]">
      <WelcomeIntro />
      <Header />
      <main className="w-full flex-1 px-4 py-12 sm:px-6 lg:px-0 lg:py-16">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
