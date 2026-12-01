/**
 * Region of the logo's 1600-wide artboard that public/brand/wordmark.svg covers. Kept apart from
 * wordmark-svg.ts so client components that show the logo don't bundle the path data.
 */
export const WORDMARK_BOX = { x: 270, y: 576, width: 1060, height: 280 } as const;
