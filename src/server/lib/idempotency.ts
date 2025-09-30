const seen = new Set<string>();

export function useIdempotency(key: string): boolean {
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
}


