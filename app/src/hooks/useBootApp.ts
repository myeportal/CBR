import { useEffect } from 'react'
import { useAppStore } from '@/state/appStore'

export function useBootApp() {
  const setBooted = useAppStore((state) => state.setBooted)

  useEffect(() => {
    setBooted(true)
  }, [setBooted])
}
