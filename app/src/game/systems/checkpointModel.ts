export function checkpointTimeExtension(checkpointIndex: number) {
  return checkpointIndex >= 2 ? 12 : 10
}
