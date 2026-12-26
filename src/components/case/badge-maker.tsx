"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { colleges } from "@/config/colleges";
import { event } from "@/config/event";
import { track } from "@/lib/analytics/track";
import { BADGE_HEIGHT, BADGE_WIDTH, drawBadge, rankFor } from "@/lib/badge/draw";
import { Button } from "../ui/button";
import { Field } from "../ui/field";

const FILE_NAME = "finforge-investigator-badge.png";
const TILT_DEGREES = 9;

function pageFonts() {
  const style = getComputedStyle(document.documentElement);
  return {
    display: `${style.getPropertyValue("--font-orbitron")}, sans-serif`,
    body: `${style.getPropertyValue("--font-inter")}, sans-serif`,
  };
}

function toFile(canvas: HTMLCanvasElement): Promise<File | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob ? new File([blob], FILE_NAME, { type: "image/png" }) : null);
    }, "image/png");
  });
}

function download(file: File) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = FILE_NAME;
  a.click();
  // Give the browser time to start the download before the address goes away.
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 10_000);
}

/** Name and college go onto a badge drawn in the browser. Nothing typed here is sent anywhere. */
export function BadgeMaker({ score }: { score: number }) {
  const [name, setName] = useState("");
  const [college, setCollege] = useState("");
  const [status, setStatus] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rank = rankFor(score);
  const shownName = name.trim() || "Your name";
  const shownCollege = college.trim() || "Your college";

  useEffect(() => {
    let current = true;
    const fonts = pageFonts();
    const draw = () => {
      if (!current || !canvasRef.current) return;
      drawBadge(canvasRef.current, { name: shownName, college: shownCollege, score, rank }, fonts);
    };
    // Draw at once, then again when the brand fonts are certainly loaded.
    draw();
    void Promise.all([
      document.fonts.load(`700 40px ${fonts.display}`),
      document.fonts.load(`400 40px ${fonts.body}`),
    ]).then(draw, draw);
    return () => {
      current = false;
    };
  }, [shownName, shownCollege, score, rank]);

  function tilt(e: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * TILT_DEGREES * 2).toFixed(1)}deg) rotateY(${(x * TILT_DEGREES * 2).toFixed(1)}deg)`;
  }
  function settle() {
    cardRef.current?.style.removeProperty("transform");
  }

  async function save(share: boolean) {
    const file = canvasRef.current && (await toFile(canvasRef.current));
    if (!file) {
      setStatus("Your browser couldn't make the image. Take a screenshot of the badge instead.");
      return;
    }
    const data = {
      files: [file],
      text: `I scored ${String(score)}/100 on the ${event.name} fraud case. Can you beat it?`,
    };
    if (share && typeof navigator.canShare === "function" && navigator.canShare(data)) {
      try {
        await navigator.share(data);
        track("badge_saved", { shared: true });
        return;
      } catch (error) {
        // Closing the share sheet is a choice, not a failure.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    download(file);
    track("badge_saved", { shared: false });
    setStatus("Badge downloaded. Post it and tag us.");
  }

  return (
    <div className="grid items-center gap-xl md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-3xl">
      <form
        className="ph-no-capture flex max-w-[28rem] flex-col gap-lg"
        onSubmit={(e) => {
          e.preventDefault();
          void save(true);
        }}
      >
        <div className="flex flex-col gap-xs">
          <h3 className="font-display text-heading-3 text-text-display">Your investigator badge</h3>
          <p className="text-body-sm text-text-secondary">
            It&apos;s made on your device. We don&apos;t see or save what you type.
          </p>
        </div>
        <Field
          id="badge-name"
          label="Name"
          autoComplete="name"
          maxLength={40}
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <Field
          id="badge-college"
          label="College"
          autoComplete="organization"
          list="badge-colleges"
          maxLength={60}
          required
          value={college}
          onChange={(e) => {
            setCollege(e.target.value);
          }}
        />
        <datalist id="badge-colleges">
          {colleges
            .filter((c) => c.id !== "other")
            .map((c) => (
              <option key={c.id} value={c.name} />
            ))}
        </datalist>
        <div className="flex flex-col gap-sm sm:flex-row">
          <Button type="submit">Share badge</Button>
          <Button
            variant="secondary"
            onClick={() => {
              void save(false);
            }}
          >
            Download badge
          </Button>
        </div>
        <p role="status" className="min-h-[1.375rem] text-body-sm text-text-secondary">
          {status}
        </p>
      </form>
      <div
        onPointerMove={tilt}
        onPointerLeave={settle}
        onPointerUp={settle}
        className="touch-pan-y"
      >
        <div ref={cardRef} className="badge-card">
          <canvas
            ref={canvasRef}
            width={BADGE_WIDTH}
            height={BADGE_HEIGHT}
            role="img"
            aria-label={`Badge: ${shownName}, ${shownCollege}. ${rank}, ${String(score)} out of 100.`}
            className="h-auto w-full rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
