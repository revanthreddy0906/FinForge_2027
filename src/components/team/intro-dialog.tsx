"use client";

import { useRef, type ReactNode } from "react";

interface IntroDialogProps {
  name: string;
  /** The introduction, rendered on the server and already in the page. */
  children: ReactNode;
}

/**
 * "Read intro" button and the native dialog it opens. The button's hit area covers the whole card
 * (its nearest positioned parent). The browser handles Escape, the focus trap and returning focus.
 */
export function IntroDialog({ name, children }: IntroDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialogRef.current?.showModal();
        }}
        className="min-h-6 cursor-pointer text-label text-text-accent underline decoration-border-default underline-offset-4 transition-colors duration-(--duration-fast) group-hover:text-text-signal after:absolute after:inset-0"
      >
        Read intro<span className="sr-only"> from {name}</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={`About ${name}`}
        onClick={(e) => {
          // The panel fills the dialog, so a click on the dialog itself landed on the backdrop.
          if (e.target === e.currentTarget) close();
        }}
        className="intro-dialog m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[44rem] overflow-y-auto overscroll-contain rounded-lg border border-border-default bg-bg-surface text-left text-text-primary"
      >
        <div className="relative p-lg md:p-2xl">
          <div className="sticky top-md z-10 float-right ml-sm">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-border-strong bg-bg-surface text-text-primary transition-colors duration-(--duration-fast) hover:bg-bg-raised"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
