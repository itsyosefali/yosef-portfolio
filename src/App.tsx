import { useCallback, useEffect, useMemo, useState } from 'react'
import { BootScreen } from './components/BootScreen'
import { CRTScreen } from './components/CRTScreen'
import { useDisplaySettings } from './hooks/useDisplaySettings'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export default function App() {
  const reduceMotion = usePrefersReducedMotion()
  const [booted, setBooted] = useState(false)
  const [bootKey, setBootKey] = useState(0)
  const [startedAt, setStartedAt] = useState(() => Date.now())
  const { settings, update } = useDisplaySettings()

  useEffect(() => {
    if (reduceMotion) setBooted(true)
  }, [reduceMotion])

  const finishBoot = useCallback(() => {
    setBooted(true)
    setStartedAt(Date.now())
  }, [])

  const reboot = useCallback(() => {
    setBooted(false)
    setBootKey((v) => v + 1)
  }, [])

  useEffect(() => {
    const setHeight = () => {
      const height = window.visualViewport?.height ?? window.innerHeight
      document.documentElement.style.setProperty('--app-height', `${height}px`)
    }
    setHeight()
    window.visualViewport?.addEventListener('resize', setHeight)
    window.addEventListener('resize', setHeight)
    return () => {
      window.visualViewport?.removeEventListener('resize', setHeight)
      window.removeEventListener('resize', setHeight)
    }
  }, [])

  const fxClass = useMemo(() => {
    const parts = ['nl-screen']
    if (settings.crt) parts.push('nl-screen--crt')
    if (settings.scanlines) parts.push('nl-screen--scanlines')
    if (settings.flicker === 'low') parts.push('nl-screen--flicker-low')
    if (settings.flicker === 'medium') parts.push('nl-screen--flicker-med')
    if (settings.curvature) parts.push('nl-screen--curve')
    return parts.join(' ')
  }, [settings])

  return (
    <div className="nl-room">
      <div className={fxClass}>
        <div className="nl-screen__grain" aria-hidden />
        <div className="nl-screen__vignette" aria-hidden />
        {booted ? (
          <CRTScreen
            onReboot={reboot}
            startedAt={startedAt}
            settings={settings}
            onUpdateSettings={update}
          />
        ) : (
          <BootScreen key={bootKey} onDone={finishBoot} reduceMotion={reduceMotion} />
        )}
      </div>
    </div>
  )
}
