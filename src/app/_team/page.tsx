import type { Metadata } from "next";
import { Footer } from "@/components/home/footer";
import { SiteNav } from "@/components/site-nav";
import { MemberCard } from "@/components/team/member-card";
import { event } from "@/config/event";
import { team } from "@/config/team";

export const metadata: Metadata = {
  title: "Team · FinForge 2027",
  description: `Meet the ${event.organiser} team organising ${event.name}.`,
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-xs focus:left-xs focus:z-50 focus:rounded-xs focus:bg-bg-accent focus:px-md focus:py-xs focus:text-label focus:text-text-on-accent"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="flex-1 px-gutter pt-2xl pb-4xl md:pt-3xl">
        <div className="mx-auto flex max-w-content flex-col gap-2xl md:gap-3xl">
          <header className="mx-auto flex max-w-[40rem] flex-col gap-md text-center">
            <h1 className="font-display text-heading-1 text-balance text-text-display">
              The team behind {event.name}
            </h1>
            <p className="text-body-lg text-text-secondary">
              Meet the {event.organiser} members putting the hackathon together. Select a card to
              read their introduction.
            </p>
          </header>

          <ul className="grid grid-cols-2 gap-x-md gap-y-2xl md:grid-cols-3 md:gap-x-lg lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name}>
                <MemberCard member={m} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
