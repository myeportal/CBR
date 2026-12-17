import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/app/layout/AppShell'
import { GarageScreen } from '@/features/garage/GarageScreen'
import { RaceScreen } from '@/features/race/RaceScreen'
import { ResultsScreen } from '@/features/results/ResultsScreen'
import { RunSetupScreen } from '@/features/run-setup/RunSetupScreen'
import { SettingsScreen } from '@/features/settings/SettingsScreen'
import { TitleScreen } from '@/features/title/TitleScreen'
import { useBootApp } from '@/hooks/useBootApp'

export function AppRouter() {
  useBootApp()

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<TitleScreen />} />
        <Route path="/run-setup" element={<RunSetupScreen />} />
        <Route path="/garage" element={<GarageScreen />} />
        <Route path="/race" element={<RaceScreen />} />
        <Route path="/results" element={<ResultsScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  )
}
