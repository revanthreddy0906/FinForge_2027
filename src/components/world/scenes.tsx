import type { ReactNode } from "react";
import {
  CameraArt,
  CameraCone,
  FingerprintArt,
  HookArt,
  ShieldArt,
} from "../register/heist-doodles";

/*
 * Pieces of the register page's heist board, carried through the home page so both read as one
 * place: the camera that spots the break-in, the phisher's hook, and the shield once it's safe.
 * Decoration only, in the empty space beside a section's heading, so wide screens only.
 */
function Scene({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block"
    >
      <div className="relative mx-auto h-full max-w-content">{children}</div>
    </div>
  );
}

export function CameraScene() {
  return (
    <Scene>
      <CameraArt className="absolute top-24 right-0 w-52 -scale-x-100" />
      <CameraCone className="absolute top-[11.5rem] right-[11.5rem] w-72 -scale-x-100" />
    </Scene>
  );
}

export function HookScene() {
  return (
    <Scene>
      <HookArt className="heist-sway absolute -top-2 right-16 w-36" />
    </Scene>
  );
}

export function ShieldScene() {
  return (
    <Scene>
      <ShieldArt className="absolute top-32 right-10 w-28" />
      <FingerprintArt className="absolute top-56 right-52 w-16" />
    </Scene>
  );
}
