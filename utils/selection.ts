/**
 * Generate `count` unique random numbers between 1 and 50 (inclusive),
 * excluding any values in `exclude` set.
 */
export function generateRandomNumbers(
  count: number,
  exclude: number[] = [],
): number[] {
  const out: number[] = [];
  while (out.length < count) {
    const n = Math.floor(Math.random() * 50) + 1;
    if (exclude.includes(n) || out.includes(n)) continue;
    out.push(n);
  }
  return out;
}
