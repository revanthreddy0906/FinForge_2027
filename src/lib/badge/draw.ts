import { TRACES } from "@/components/brand/circuit-traces";
import { BODY_D, KEYHOLE_D, SHACKLE_D } from "@/components/brand/padlock-geometry";
import { event } from "@/config/event";
import { tokens } from "@/design/tokens";

/** Portrait 4:5, the tallest shape Instagram shows in full. */
export const BADGE_WIDTH = 1080;
export const BADGE_HEIGHT = 1350;
const MARGIN = 96;

export interface BadgeDetails {
  name: string;
  college: string;
  score: number;
  /** Rank earned, e.g. "Lead investigator". */
  rank: string;
}

export function rankFor(score: number): string {
  if (score === 100) return "Chief investigator";
  if (score >= 80) return "Lead investigator";
  if (score >= 50) return "Fraud analyst";
  return "Investigator in training";
}

const c = tokens.primitives;

/** Sets the largest size, up to `max`, at which the text fits between the margins. */
function setFittedFont(ctx: CanvasRenderingContext2D, text: string, family: string, max: number) {
  const room = BADGE_WIDTH - 2 * MARGIN;
  ctx.font = `700 ${String(max)}px ${family}`;
  const width = ctx.measureText(text).width;
  if (width > room) ctx.font = `700 ${String(Math.floor((max * room) / width))}px ${family}`;
}

/** The padlock and its traces, in the logo's own coordinates (lock centred on x = 800). */
function drawLock(ctx: CanvasRenderingContext2D) {
  const scale = 0.95;
  ctx.save();
  ctx.translate(BADGE_WIDTH / 2 - 800 * scale, 20);
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  for (const mirrored of [false, true]) {
    ctx.save();
    if (mirrored) ctx.transform(-1, 0, 0, 1, 1600, 0);
    ctx.lineWidth = 3;
    ctx.strokeStyle = c["teal/400"];
    for (const { d, node } of TRACES) {
      ctx.stroke(new Path2D(d));
      ctx.beginPath();
      ctx.arc(node.x, node.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = node.kind === "glow" ? c["mint/300"] : c["blackish/950"];
      ctx.fill();
      if (node.kind === "ring") ctx.stroke();
    }
    ctx.restore();
  }
  ctx.strokeStyle = c["lime/300"];
  ctx.lineWidth = 30;
  ctx.stroke(new Path2D(SHACKLE_D));
  const lime = ctx.createLinearGradient(661, 340, 939, 500);
  lime.addColorStop(0, c["lime/300"]);
  lime.addColorStop(0.45, c["lime/400"]);
  lime.addColorStop(1, c["lime/600"]);
  ctx.fillStyle = lime;
  ctx.fill(new Path2D(BODY_D));
  ctx.fillStyle = c["blackish/950"];
  ctx.fill(new Path2D(KEYHOLE_D));
  ctx.restore();
}

/** Draws the whole badge. Everything happens on the visitor's device. */
export function drawBadge(
  canvas: HTMLCanvasElement,
  badge: BadgeDetails,
  fonts: { display: string; body: string },
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, BADGE_WIDTH, BADGE_HEIGHT);

  const glow = ctx.createRadialGradient(BADGE_WIDTH / 2, 380, 40, BADGE_WIDTH / 2, 380, 760);
  glow.addColorStop(0, c["emerald/800"]);
  glow.addColorStop(1, c["blackish/950"]);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, BADGE_WIDTH, BADGE_HEIGHT);
  ctx.strokeStyle = c["lime/400"];
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, BADGE_WIDTH - 72, BADGE_HEIGHT - 72);
  drawLock(ctx);

  ctx.textAlign = "left";
  ctx.fillStyle = c["peach/100"];
  setFittedFont(ctx, badge.name, fonts.display, 92);
  ctx.fillText(badge.name, MARGIN, 710);
  ctx.fillStyle = c["cream/50"];
  setFittedFont(ctx, badge.college, fonts.body, 44);
  ctx.fillText(badge.college, MARGIN, 784);

  ctx.fillStyle = c["lime/400"];
  setFittedFont(ctx, badge.rank, fonts.display, 48);
  ctx.fillText(badge.rank, MARGIN, 908);
  ctx.font = `700 150px ${fonts.display}`;
  const score = String(badge.score);
  ctx.fillText(score, MARGIN, 1076);
  const scoreWidth = ctx.measureText(score).width;
  ctx.fillStyle = c["sage/300"];
  ctx.font = `400 40px ${fonts.body}`;
  ctx.fillText("out of 100", MARGIN + scoreWidth + 28, 1076);

  ctx.fillStyle = c["emerald/700"];
  ctx.fillRect(MARGIN, 1142, BADGE_WIDTH - 2 * MARGIN, 2);
  ctx.fillStyle = c["peach/100"];
  ctx.font = `700 40px ${fonts.display}`;
  ctx.fillText(event.name, MARGIN, 1212);
  ctx.fillStyle = c["sage/300"];
  ctx.font = `400 32px ${fonts.body}`;
  ctx.fillText(`${event.dateLabel}, ${event.venue.city}`, MARGIN, 1262);
  ctx.textAlign = "right";
  ctx.fillText(`@${event.instagram.handle}`, BADGE_WIDTH - MARGIN, 1262);
}
