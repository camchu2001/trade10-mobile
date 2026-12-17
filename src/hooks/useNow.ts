import { useEffect, useState } from 'react';

// Often enough that Join turns on and off close to the right time.
export const timeLabelRefreshMs = 15 * 1000;

// The time now (ms), updated every `everyMs` so time-based labels stay right.
// Pass null to skip the updates.
export const useNow = (everyMs: number | null): number => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (everyMs === null) return;
    const timer = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(timer);
  }, [everyMs]);

  return now;
};
