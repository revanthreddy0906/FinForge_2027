import { event, eventAtPlace, siteUrl } from "@/config/event";
import { formatPaise } from "@/lib/payments/amount";

export interface ConfirmationDetails {
  reference: string;
  teamName: string;
  amountPaise: number;
}

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

/** Team names are typed by the public, so they are escaped before going into the HTML version. */
export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Email apps ignore CSS variables, so the brand colours are repeated here (see globals.css).
const colour = {
  page: "#f9ecd6",
  card: "#ffffff",
  header: "#012b25",
  headerText: "#f9ecd6",
  accent: "#86bf78",
  text: "#011a16",
  muted: "#17604a",
  line: "#aed4a6",
} as const;
const font = "font-family:Inter,Arial,Helvetica,sans-serif;";

/**
 * The email a team leader gets once Razorpay confirms the fee. The same input always gives the
 * same text: Resend only recognises a repeat send as a duplicate when the content is identical.
 */
export function buildConfirmationEmail(details: ConfirmationDetails): EmailContent {
  const intro = `Your registration for ${event.name} is confirmed. We have received your team's registration fee.`;
  const rows: readonly (readonly [string, string])[] = [
    ["Team", details.teamName],
    ["Team reference", details.reference],
    ["Amount paid", formatPaise(details.amountPaise)],
    ["Event dates", event.dateLabel],
  ];
  const keep =
    "Please keep your team reference safe. You will need it on the event day and whenever you contact us.";
  const next = `The ${String(event.hackathonHours)}-hour hackathon takes place ${eventAtPlace}. We will share further details with you before the event.`;
  const share =
    "This email is sent to the team leader only. Please share it with your team members.";
  const help = "Questions? Reply to this email or call one of the organisers:";

  const text = [
    "Dear team leader,",
    intro,
    rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    keep,
    next,
    share,
    [help, ...event.contacts.map((c) => `${c.name}: ${c.phoneLabel}`)].join("\n"),
    `${event.organiser}\n${siteUrl}`,
  ].join("\n\n");

  const p = (content: string) =>
    `<p style="margin:0 0 16px;${font}font-size:16px;line-height:24px;color:${colour.text};">${content}</p>`;
  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><th scope="row" align="left" valign="top" style="padding:10px 12px 10px 0;border-bottom:1px solid ${colour.line};${font}font-size:14px;line-height:20px;font-weight:normal;color:${colour.muted};">${label}</th>` +
        `<td align="right" style="padding:10px 0;border-bottom:1px solid ${colour.line};${font}font-size:16px;line-height:20px;font-weight:bold;color:${colour.text};word-break:break-word;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const contacts = event.contacts
    .map(
      (c) =>
        `${c.name}: <a href="tel:${c.phone}" style="color:${colour.muted};">${c.phoneLabel}</a>`,
    )
    .join("<br>");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Registration confirmed</title>
</head>
<body style="margin:0;padding:0;background-color:${colour.page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${colour.page};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:${colour.card};">
<tr><td style="padding:28px 24px;background-color:${colour.header};border-bottom:4px solid ${colour.accent};">
<p style="margin:0 0 8px;${font}font-size:14px;line-height:20px;letter-spacing:1px;color:${colour.accent};">${event.name}</p>
<h1 style="margin:0;font-family:Orbitron,Arial,Helvetica,sans-serif;font-size:24px;line-height:32px;color:${colour.headerText};">Registration confirmed</h1>
</td></tr>
<tr><td style="padding:28px 24px 12px;">
${p("Dear team leader,")}
${p(intro)}
<table width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;border-top:1px solid ${colour.line};">${tableRows}</table>
${p(keep)}
${p(next)}
${p(share)}
${p(`${help}<br>${contacts}`)}
</td></tr>
<tr><td style="padding:16px 24px 24px;border-top:1px solid ${colour.line};${font}font-size:14px;line-height:20px;color:${colour.muted};">${event.organiser}<br><a href="${siteUrl}" style="color:${colour.muted};">${siteUrl.replace("https://", "")}</a></td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { subject: `Registration confirmed: ${details.reference} | ${event.name}`, text, html };
}
