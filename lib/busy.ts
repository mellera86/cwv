// Block the main thread for `ms` milliseconds: stands in for heavy JavaScript work.
export function busy(ms: number) {
  const end = performance.now() + ms;
  while (performance.now() < end) {}
}

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
