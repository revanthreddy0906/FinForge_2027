import { Bezel, Dial, Hub, Treasure } from "./dial-shapes";

interface VaultDoorProps {
  /** Digits won so far. The dial turns once round and on to each new one. */
  digits: readonly number[];
  open: boolean;
  className?: string;
}

/** The vault itself. Decorative: the PIN list beside it says the same in words. */
export function VaultDoor({ digits, open, className = "" }: VaultDoorProps) {
  const turn = digits.length * 360 + (digits.at(-1) ?? 0) * 36;
  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <Treasure />
      <span className={`vault-door absolute inset-0 block ${open ? "is-open" : ""}`}>
        <span
          className="vault-turn absolute inset-[3%] block"
          style={{ transform: `rotate(${String(-turn)}deg)` }}
        >
          <Dial />
        </span>
        <Hub />
      </span>
      <Bezel />
    </div>
  );
}
