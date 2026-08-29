import { useEffect, useMemo, useState } from 'react'

const BOOT_LINES = [
  'CODE_ARTISAN BIOS v2.02  (C) 2020-2026',
  'CPU: Systems Architect @ 3.20GHz',
  'Memory Test: 65536K OK',
  '',
  'Detecting storage .............. [OK]',
  'Mounting /dev/erpnext .......... [OK]',
  'Mounting /dev/laravel .......... [OK]',
  'Loading CA-OS kernel ........... [OK]',
  '',
  'CA-OS 1.0 (tty1)',
  'login: yousef',
  'Last login: from tripoli.ly on crt0',
]

export function BootScreen({
  onDone,
  reduceMotion,
}: {
  onDone: () => void
  reduceMotion: boolean
}) {
  const [count, setCount] = useState(reduceMotion ? BOOT_LINES.length : 0)
  const visible = useMemo(() => BOOT_LINES.slice(0, count), [count])

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(onDone, 200)
      return () => window.clearTimeout(timer)
    }

    if (count >= BOOT_LINES.length) {
      const timer = window.setTimeout(onDone, 450)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => setCount((value) => value + 1), 140)
    return () => window.clearTimeout(timer)
  }, [count, onDone, reduceMotion])

  useEffect(() => {
    const skip = () => onDone()
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  return (
    <button
      type="button"
      className="relative z-10 flex h-full w-full flex-col items-start justify-start overflow-hidden p-5 text-left font-mono text-[15px] leading-6 text-phosphor sm:p-8 sm:text-base"
      onClick={onDone}
    >
      {visible.map((line, index) => (
        <div key={`${line}-${index}`} className="max-w-full break-words">
        {line || '\u00A0'}
      </div>
      ))}
      {count < BOOT_LINES.length ? <span className="cursor-blink">█</span> : null}
      <span className="mt-auto text-phosphor-dim text-xs">TAP TO SKIP POST</span>
    </button>
  )
}
