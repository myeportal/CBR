export function estimateCollisionPenalty(speed: number, durability: number) {
  const severity = Math.max(8, speed / 18)
  return Math.max(4, Math.round(severity - durability / 20))
}
