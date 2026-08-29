import { useCallback, useEffect, useState } from 'react'

export type DisplaySettings = {
  crt: boolean
  scanlines: boolean
  flicker: 'low' | 'medium' | 'off'
  sound: boolean
  curvature: boolean
}

const STORAGE_KEY = 'yosefnet-display-settings'

const DEFAULTS: DisplaySettings = {
  crt: true,
  scanlines: true,
  flicker: 'low',
  sound: false,
  curvature: false,
}

function load(): DisplaySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULTS
    return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    return DEFAULTS
  }
}

export function useDisplaySettings() {
  const [settings, setSettings] = useState<DisplaySettings>(DEFAULTS)

  useEffect(() => {
    setSettings(load())
  }, [])

  const update = useCallback((patch: Partial<DisplaySettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { settings, update }
}
