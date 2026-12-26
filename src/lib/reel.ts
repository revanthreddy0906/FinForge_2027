/**
 * The digits printed on a counting-down reel around `digit`, top to bottom: `before` earlier
 * digits, the digit itself, then the next one. `size` is how many digits the reel carries
 * (6 for the tens of minutes), so 0 is followed by the reel's highest digit.
 */
export function reelDigits(digit: number, size: number, before: number): number[] {
  return Array.from({ length: before + 2 }, (_, i) => {
    const step = digit + before - i;
    return ((step % size) + size) % size;
  });
}
