export function checkpointTimeExtension(checkpointIndex: number) {
  if (checkpointIndex >= 4) return 14
  if (checkpointIndex >= 2) return 12
  return 10
}
