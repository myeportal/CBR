import type { PropsWithChildren } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Title' },
  { to: '/run-setup', label: 'Run Setup' },
  { to: '/garage', label: 'Garage' },
  { to: '/race', label: 'Race' },
  { to: '/results', label: 'Results' },
  { to: '/settings', label: 'Settings' },
]

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.22),_transparent_32%),linear-gradient(180deg,_#09090b_0%,_#111827_56%,_#030712_100%)] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.05] px-5 py-4 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-orange-300">Cannon Ball Run</p>
              <h1 className="text-3xl font-semibold text-white">Structured Browser MVP</h1>
            </div>
            <p className="max-w-2xl text-sm text-zinc-300">
              Milestone 3 vertical slice for the arcade coast-to-coast racer: multi-stage route flow,
              persistent garage progression, live race HUD, results, and settings.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full border px-3 py-1.5 text-sm transition ${
                    isActive
                      ? 'border-orange-300 bg-orange-400/20 text-orange-100'
                      : 'border-white/10 bg-black/20 text-zinc-300 hover:border-white/20 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
