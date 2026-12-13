import Image from "next/image";
import { initials, type TeamMember } from "@/config/team";
import { IntroDialog } from "./intro-dialog";

interface PortraitProps {
  member: TeamMember;
  className?: string;
}

/**
 * Photo, or initials until there is one. The photos are already compressed, so they are served as
 * static files (unoptimized) and never use the host's image-resizing quota.
 */
function Portrait({ member, className = "" }: PortraitProps) {
  return member.profile ? (
    <Image
      // Not the whole import: it also carries a blur preview that would be sent but never used.
      src={member.profile.photo.src}
      width={member.profile.photo.width}
      height={member.profile.photo.height}
      alt=""
      unoptimized
      className={`w-full object-cover object-top ${className}`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`surface-glow grid w-full place-items-center font-display text-heading-1 text-text-muted ${className}`}
    >
      {initials(member.name)}
    </span>
  );
}

function Role({ member }: { member: TeamMember }) {
  return (
    <p className="text-body-sm text-text-signal">
      {member.role}
      {member.department && <span className="block text-text-muted">{member.department}</span>}
    </p>
  );
}

function Intro({ member }: { member: TeamMember }) {
  const { profile } = member;
  if (!profile) return null;
  return (
    <>
      <div className="flex flex-col gap-md sm:flex-row sm:items-end sm:gap-lg">
        <Portrait member={member} className="aspect-4/5 max-w-28 rounded-sm md:max-w-40" />
        <div className="flex min-w-0 flex-col gap-2xs">
          <p className="font-display text-heading-3 text-text-display">{member.name}</p>
          <Role member={member} />
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center self-start text-label text-text-accent underline underline-offset-4 hover:text-text-signal"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
      <div className="clear-both mt-lg flex flex-col gap-md text-body text-text-secondary">
        {profile.intro.map((paragraph, i) => (
          // A fixed list, and the text as a key would send every intro twice.
          <p key={i} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
    </>
  );
}

interface MemberCardProps {
  member: TeamMember;
  /** Leaders get a larger, centred card; members a square photo. */
  rank: "leader" | "head" | "member";
}

/** One person on /team. With an intro the whole card opens it; without one it says so. */
export function MemberCard({ member, rank }: MemberCardProps) {
  const leader = rank === "leader";
  return (
    <article className={`group relative flex flex-col gap-sm ${leader ? "text-center" : ""}`}>
      <Portrait
        member={member}
        className={
          "rounded-md border border-border-default transition-colors duration-(--duration-fast) " +
          "group-has-[button]:group-hover:border-border-focus " +
          (rank === "member" ? "aspect-square" : "aspect-4/5")
        }
      />
      <div className="flex flex-col gap-2xs">
        <h3
          className={
            leader
              ? "font-display text-heading-4 text-text-display"
              : "text-heading-4 text-text-display"
          }
        >
          {member.name}
        </h3>
        <Role member={member} />
      </div>
      {member.profile ? (
        <>
          <p className="text-body-sm text-text-secondary">{member.profile.teaser}</p>
          <div>
            <IntroDialog name={member.name}>
              <Intro member={member} />
            </IntroDialog>
          </div>
        </>
      ) : (
        <p className="text-body-sm text-text-muted">Intro coming soon</p>
      )}
    </article>
  );
}
