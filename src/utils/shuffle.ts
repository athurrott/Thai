export function shuffleArray<T>(arr: readonly T[], seedStr: string): T[] {
  const copy = arr.slice();
  let seed = 0;
  for (let s = 0; s < seedStr.length; s += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(s)) % 1000003;
  }
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (seed * 16807 + 7) % 2147483647;
    const j = seed % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
