import type { Metadata } from "next";
import { Footer } from "@/components/home/footer";
import { SiteNav } from "@/components/site-nav";
import { VaultPuzzle } from "@/components/vault/vault-puzzle";

export const metadata: Metadata = {
  title: "Crack the vault · FinForge 2027",
  description:
    "Solve four short fraud detection challenges to reveal the PIN and open the vault. From FinForge 2027, the fraud detection and cybersecurity hackathon in Hyderabad.",
  alternates: { canonical: "/vault" },
};

export default function VaultPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-xs focus:left-xs focus:z-50 focus:rounded-xs focus:bg-bg-accent focus:px-md focus:py-xs focus:text-label focus:text-text-on-accent"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="hero-glow flex-1 px-gutter pt-xl pb-section md:pt-3xl">
        <div className="mx-auto flex max-w-content flex-col gap-xl md:gap-2xl">
          <header className="flex flex-col gap-sm max-lg:items-center max-lg:text-center">
            <h1 className="font-display text-display-lg text-text-display">Crack the vault</h1>
            <p className="max-w-[36rem] text-body-lg text-text-secondary">
              The vault is secured by a four-digit PIN. Complete four short fraud detection
              challenges to reveal each digit.
            </p>
          </header>
          <VaultPuzzle />
        </div>
      </main>
      <Footer />
    </>
  );
}
