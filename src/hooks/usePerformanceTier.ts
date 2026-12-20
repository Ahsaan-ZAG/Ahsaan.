import { useEffect, useState } from 'react';
import type { PerformanceTier } from '../config/scene';

export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>('mid');

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 4;
    const dpr = window.devicePixelRatio ?? 1;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const small = window.innerWidth < 768;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;

    let next: PerformanceTier = 'high';
    if (saveData || cores <= 2) next = 'low';
    else if (small || coarse) next = 'mobile';
    else if (cores <= 4 || dpr > 2.5) next = 'mid';

    setTier(next);
  }, []);

  return tier;
}
