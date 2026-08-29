import { useEffect, useMemo, useState } from 'react'

const BOOT_LINES = [
  'YOSEFNET BIOS v2.6.08',
  '',
  'MEMORY CHECK ............ OK',
  'NETWORK ADAPTER ......... OK',
  'PROFILE DATABASE ........ OK',
  'PROJECT DATABASE ........ OK',
  'GITHUB CONNECTION ....... OK',
  'MCP INTERFACE ........... OK',
  '',
  'INITIALIZING YOSEFNET...',
]

export function BootScreen({
  onDone,
  reduceMotion,
}: {
  onDone: () => void
  reduceMotion: boolean
}) {
  const [count, setCount] = useState(reduceMotion ? BOOT_LINES.length : 1)
  const [progress, setProgress] = useState(reduceMotion ? 100 : 0)
  const [ready, setReady] = useState(reduceMotion)
  const visible = useMemo(() => BOOT_LINES.slice(0, count), [count])

  useEffect(() => {
    const skip = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') onDone()
    }
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  useEffect(() => {
    if (reduceMotion) {
      const t = window.setTimeout(onDone, 250)
      return () => window.clearTimeout(t)
    }
    if (count < BOOT_LINES.length) {
      const t = window.setTimeout(() => setCount((v) => v + 1), 90)
      return () => window.clearTimeout(t)
    }
    if (progress < 100) {
      const t = window.setTimeout(() => setProgress((v) => Math.min(100, v + 10)), 50)
      return () => window.clearTimeout(t)
    }
    if (!ready) {
      const t = window.setTimeout(() => setReady(true), 200)
      return () => window.clearTimeout(t)
    }
  }, [count, onDone, progress, ready, reduceMotion])

  const bar = '█'.repeat(Math.floor(progress / 5)) + '░'.repeat(20 - Math.floor(progress / 5))

  return (
    <button type="button" className="nl-boot" onClick={onDone} aria-label="Skip boot sequence">
      <div className="nl-boot__inner">
        {visible.map((line, i) => (
          <div key={`${line}-${i}`}>{line || '\u00A0'}</div>
        ))}
        {count >= BOOT_LINES.length ? (
          <>
            <div className="nl-boot__bar">
              {bar} {progress}%
            </div>
            {ready ? (
              <>
                <div>CONNECTION ESTABLISHED.</div>
                <div>WELCOME, USER.</div>
                <div className="nl-boot__prompt">
                  PRESS ENTER TO CONTINUE<span className="nl-cursor">_</span>
                </div>
              </>
            ) : null}
          </>
        ) : (
          <span className="nl-cursor">█</span>
        )}
        <div className="nl-boot__skip">CLICK OR PRESS ENTER TO SKIP</div>
      </div>
    </button>
  )
}
