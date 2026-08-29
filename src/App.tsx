import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { BootScreen } from './components/BootScreen'
import { CrtShell } from './components/CrtShell'

export default function App() {
  const reduceMotion = useReducedMotion() ?? false
  const [booted, setBooted] = useState(reduceMotion)
  const [bootKey, setBootKey] = useState(0)

  const finishBoot = useCallback(() => setBooted(true), [])
  const reboot = useCallback(() => {
    setBooted(false)
    setBootKey((value) => value + 1)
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

  return (
    <div className="crt-room">
      <div className="crt-bezel">
        <div className="crt-screen crt-flicker">
          <div className="crt-refresh" />
          {booted ? (
            <CrtShell onReboot={reboot} />
          ) : (
            <BootScreen key={bootKey} onDone={finishBoot} reduceMotion={reduceMotion} />
          )}
        </div>
        <span className="power-led" aria-hidden />
      </div>
    </div>
  )
}
