import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  banner,
  completeToken,
  promptPrefix,
  runCommand,
  type Line,
} from '../lib/commands'

type Entry = {
  prompt?: string
  lines: Line[]
}

const HOTKEYS = [
  { key: 'F1', command: 'help' },
  { key: 'F2', command: 'about' },
  { key: 'F3', command: 'projects' },
  { key: 'F4', command: 'cv' },
  { key: 'F5', command: 'contact' },
]

function toneClass(tone?: Line['tone']) {
  if (tone === 'dim') return 'text-phosphor-dim'
  if (tone === 'warn') return 'text-[#ffb070]'
  if (tone === 'ok' || tone === 'hot') return 'text-phosphor-hot'
  return 'text-phosphor'
}

export function CrtShell({ onReboot }: { onReboot: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([{ lines: banner() }])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [clock, setClock] = useState(() => new Date())
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight })
  }, [entries, value])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const onHotkey = (event: globalThis.KeyboardEvent) => {
      const hit = HOTKEYS.find((item) => item.key === event.key)
      if (!hit) return
      event.preventDefault()
      submit(hit.command)
    }
    window.addEventListener('keydown', onHotkey)
    return () => window.removeEventListener('keydown', onHotkey)
  }, [])

  function submit(raw: string) {
    const command = raw.trim()
    const result = runCommand(command)
    if (command) {
      setHistory((prev) => [command, ...prev.filter((item) => item !== command)].slice(0, 50))
    }
    setHistoryIndex(-1)
    setValue('')

    if (result.action === 'clear') {
      setEntries([])
      return
    }
    if (result.action === 'reboot') {
      onReboot()
      return
    }
    if (result.action === 'open' && result.url) {
      window.open(result.url, '_blank', 'noreferrer')
    }

    setEntries((prev) => [
      ...prev,
      { prompt: `${promptPrefix()} ${command}`, lines: result.lines },
    ])
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      submit(value)
      return
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      const completed = completeToken(value)
      if (completed) setValue(completed)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const next = history[historyIndex + 1]
      if (next) {
        setHistoryIndex((index) => index + 1)
        setValue(next)
      }
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex <= 0) {
        setHistoryIndex(-1)
        setValue('')
        return
      }
      const next = history[historyIndex - 1]
      setHistoryIndex((index) => index - 1)
      setValue(next ?? '')
    }
  }

  return (
    <div className="relative z-10 flex h-full min-h-0 flex-col font-mono text-[13px] leading-5 sm:text-[15px] sm:leading-6">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-phosphor/25 px-3 py-2 text-[10px] tracking-widest text-phosphor-dim sm:px-6 sm:text-xs">
        <span>CA-OS 1.0</span>
        <span className="hidden sm:inline">TTY1 · PHOSPHOR · TRIPOLI</span>
        <span>
          {clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      <div
        ref={scrollerRef}
        className="term-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 sm:px-6 sm:py-4"
        onClick={() => inputRef.current?.focus()}
      >
        {entries.map((entry, index) => (
          <div key={index} className="mb-3 break-words whitespace-pre-wrap">
            {entry.prompt ? <div className="text-phosphor-hot">{entry.prompt}</div> : null}
            {entry.lines.map((line, lineIndex) =>
              line.href ? (
                <a
                  key={lineIndex}
                  href={line.href}
                  target={line.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`term-link block ${toneClass(line.tone)}`}
                >
                  {line.text || '\u00A0'}
                </a>
              ) : (
                <div key={lineIndex} className={toneClass(line.tone)}>
                  {line.text || '\u00A0'}
                </div>
              ),
            )}
          </div>
        ))}

        <label className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-start sm:gap-2">
          <span className="shrink-0 text-phosphor-hot">
            <span className="sm:hidden">$</span>
            <span className="hidden sm:inline">{promptPrefix()}</span>
          </span>
          <span className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              aria-label="Terminal command"
              className="w-full bg-transparent text-phosphor outline-none"
            />
          </span>
        </label>
      </div>

      <div className="grid shrink-0 grid-cols-3 gap-1.5 border-t border-phosphor/25 px-2 py-2 text-[10px] tracking-wider sm:flex sm:flex-wrap sm:gap-2 sm:px-4 sm:text-[11px]">
        {HOTKEYS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => submit(item.command)}
            className="rounded-sm border border-phosphor/30 px-2 py-2 text-center text-phosphor active:bg-phosphor active:text-crt sm:py-1 sm:hover:bg-phosphor sm:hover:text-crt"
          >
            <span className="sm:hidden">{item.command.toUpperCase()}</span>
            <span className="hidden sm:inline">
              {item.key} {item.command.toUpperCase()}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
