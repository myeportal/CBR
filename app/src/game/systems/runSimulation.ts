import type { RunSnapshot } from '@/types/game'

export function deriveCheckpointDistance(checkpointCount: number, stageLengthSeconds: number) {
  return Math.max(120, Math.round((stageLengthSeconds * 14) / checkpointCount))
}

export function deriveHeatBand(heat: number) {
  if (heat < 35) return 'stable'
  if (heat < 70) return 'rising'
  return 'critical'
}

export function projectStageProgress(snapshot: RunSnapshot, targetDistance: number) {
  return Math.min(100, Math.round((snapshot.distance / targetDistance) * 100))
}
