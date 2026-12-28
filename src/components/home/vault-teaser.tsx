import Link from "next/link";
import { vaultGames } from "@/config/vault";
import { Bezel, Dial, Hub } from "../vault/dial-shapes";

/** Right after the prize pool: a small locked vault that leads to the game on /vault. */
export function VaultTeaser() {
  return (
    <aside aria-label="Crack the vault" data-reveal>
      <Link
        href="/vault"
        prefetch={false}
        className="vault-teaser group grid items-center gap-lg rounded-md border border-border-default bg-bg-canvas p-lg transition-colors duration-(--duration-fast) hover:border-bg-accent max-sm:justify-items-center max-sm:text-center sm:grid-cols-[auto_1fr] sm:gap-xl sm:p-xl lg:grid-cols-[auto_1fr_auto]"
      >
        <span aria-hidden="true" className="relative block size-32 sm:row-span-2 lg:row-span-1">
          <span className="vault-teaser-dial absolute inset-[3%] block">
            <Dial />
          </span>
          <Hub />
          <Bezel />
        </span>
        <span className="flex flex-col gap-2xs">
          <span className="font-display text-heading-2 text-balance text-text-display">
            Can you open the vault?
          </span>
          <span className="text-body text-text-secondary">
            Test your fraud detection skills with four short challenges. Each one reveals a digit of
            the PIN.
          </span>
        </span>
        <span className="flex flex-col gap-md max-sm:items-center">
          <span aria-hidden="true" className="flex gap-xs">
            {vaultGames.map((game) => (
              <span
                key={game.title}
                className="grid h-11 w-9 place-items-center rounded-xs border border-border-strong bg-bg-deep font-display text-heading-3 text-text-accent"
              >
                ?
              </span>
            ))}
          </span>
          <span className="flex items-center gap-xs font-display text-button text-text-accent">
            <span className="underline decoration-border-strong underline-offset-8 group-hover:decoration-current">
              Crack the vault
            </span>
            <span
              aria-hidden="true"
              className="transition-transform duration-(--duration-fast) ease-standard motion-safe:group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </span>
      </Link>
    </aside>
  );
}
