import { event } from "@/config/event";

/** Compact organiser list for the footer: full name, then the tap-to-call number. */
export function ContactPhones() {
  return (
    <ul className="flex flex-col gap-sm">
      {event.contacts.map((c) => (
        <li key={c.phone} className="flex flex-col">
          <span className="text-body-sm text-text-primary">{c.name}</span>
          <a
            href={`tel:${c.phone}`}
            className="text-body-sm text-text-secondary tabular-nums transition-colors duration-(--duration-fast) ease-standard hover:text-text-primary"
          >
            <span className="sr-only">Call {c.name} on </span>
            {c.phoneLabel}
          </a>
        </li>
      ))}
    </ul>
  );
}
