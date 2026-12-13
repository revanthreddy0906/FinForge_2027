import type { Metadata } from "next";
import { Footer } from "@/components/home/footer";
import { SiteNav } from "@/components/site-nav";
import { MemberCard } from "@/components/team/member-card";
import { Branch, Trunk } from "@/components/team/org-trace";
import { event } from "@/config/event";
import { leadership, teamHeads, teamMembers, type TeamMember } from "@/config/team";

export const metadata: Metadata = {
  title: "Team · FinForge 2027",
  description: `Meet the ${event.organiser} team organising ${event.name}: the office holders, team heads, members and organising committee.`,
  alternates: { canonical: "/team" },
};

/** Five to a row on large screens, where the trace lights one node per column. */
const COLUMNS = 5;

function Group({
  id,
  title,
  members,
  rank,
}: {
  id: string;
  title: string;
  members: readonly TeamMember[];
  rank: "head" | "member";
}) {
  return (
    <section aria-labelledby={id}>
      <Trunk />
      <h2
        id={id}
        className="py-md text-center font-display text-heading-2 text-balance text-text-display"
      >
        {title}
      </h2>
      <Trunk />
      <div className="hidden lg:block">
        <Branch columns={COLUMNS} />
      </div>
      <ul className="mt-lg grid grid-cols-2 gap-x-md gap-y-2xl sm:grid-cols-3 md:gap-x-lg lg:mt-0 lg:grid-cols-5">
        {members.map((m) => (
          <li key={m.name}>
            <MemberCard member={m} rank={rank} />
          </li>
        ))}
      </ul>
    </section>
  );
}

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
        <div className="mx-auto flex max-w-content flex-col gap-xl">
          <header className="mx-auto flex max-w-[40rem] flex-col gap-md text-center">
            <h1 className="font-display text-heading-1 text-balance text-text-display">
              The team behind {event.name}
            </h1>
            <p className="text-body-lg text-text-secondary">
              Meet the {event.organiser} members putting the hackathon together. Select a card to
              read their introduction.
            </p>
          </header>

          <section aria-labelledby="leadership">
            <h2 id="leadership" className="sr-only">
              Leadership
            </h2>
            {leadership.map((row, i) => (
              <div key={row[0]?.role} className={i === 0 ? "" : "mt-xl"}>
                {i > 0 && <Trunk />}
                <div
                  className="mx-auto [--leader:11rem] md:[--leader:15rem]"
                  style={{
                    maxWidth: `calc(${String(row.length)} * var(--leader) + ${String(row.length - 1)} * var(--spacing-lg))`,
                  }}
                >
                  <Branch columns={row.length} />
                  <ul
                    className="grid gap-x-lg"
                    style={{ gridTemplateColumns: `repeat(${String(row.length)}, minmax(0, 1fr))` }}
                  >
                    {row.map((m) => (
                      <li key={m.name}>
                        <MemberCard member={m} rank="leader" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </section>

          <Group id="team-heads" title="Team heads" members={teamHeads} rank="head" />
          <Group id="team-members" title="Members and OC" members={teamMembers} rank="member" />
        </div>
      </main>
      <Footer />
    </>
  );
}
