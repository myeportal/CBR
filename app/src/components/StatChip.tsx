interface StatChipProps {
  label: string
  value: string
  accent?: string
}

export function StatChip({ label, value, accent = 'bg-white/[0.08]' }: StatChipProps) {
  return (
    <div className={`rounded-2xl border border-white/10 ${accent} px-3 py-2`}>
      <div className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">{label}</div>
      <div className="mt-1 text-lg font-semibold text-white">{value}</div>
    </div>
  )
}
