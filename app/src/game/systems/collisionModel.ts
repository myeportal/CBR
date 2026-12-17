export function estimateCollisionPenalty(speed: number, durability: number, severityScale = 1) {
  const severity = Math.max(10, speed / 10) * severityScale
  return Math.max(5, Math.round(severity - durability / 18))
}
