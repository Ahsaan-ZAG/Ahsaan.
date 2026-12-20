/** Central 3D scene configuration — background stays dark, artwork stays bright. */
export const visualConfig = {
  background: '#080D09',
  core: {
    color: '#C7F36A',
    emissive: '#A5D95B',
    emissiveIntensity: 1.35,
    metalness: 0.65,
    roughness: 0.22,
  },
  bloom: {
    intensity: 0.75,
    luminanceThreshold: 0.65,
    luminanceSmoothing: 0.3,
  },
  particles: { color: '#C7F36A', opacity: 0.9 },
} as const;

export type PerformanceTier = 'high' | 'mid' | 'mobile' | 'low';

export interface TierConfig {
  dpr: [number, number];
  particles: number;
  shardCount: number;
  bloom: boolean;
  detail: number;
}

export const tierConfigs: Record<PerformanceTier, TierConfig> = {
  high: { dpr: [1, 1.75], particles: 1500, shardCount: 26, bloom: true, detail: 2 },
  mid: { dpr: [1, 1.5], particles: 800, shardCount: 16, bloom: true, detail: 1 },
  mobile: { dpr: [1, 1.25], particles: 320, shardCount: 10, bloom: false, detail: 1 },
  low: { dpr: [1, 1], particles: 140, shardCount: 6, bloom: false, detail: 0 },
};
