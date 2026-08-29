import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { banner, completeToken, promptPrefix, runCommand, type Line } from '../lib/commands'

type Entry = { prompt?: string; lines: Line[] }

function toneClass(tone?: Line['tone']) {
  if (tone === 'dim') return 'is-dim'
  if (tone === 'warn') return 'is-warn'
  if (tone === 'ok' || tone === 'hot') return 'is-hot'
  return ''
}

export function Terminal({ onReboot }: { onReboot: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([{ lines: banner() }])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight })
  }, [entries, value])

  useEffect(() => {
    inputRef.current?.focus()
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

    setEntries((prev) => [...prev, { prompt: `${promptPrefix()} ${command}`, lines: result.lines }])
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
        setHistoryIndex((i) => i + 1)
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
      setHistoryIndex((i) => i - 1)
      setValue(next ?? '')
    }
  }

  return (
    <div className="nl-terminal" onClick={() => inputRef.current?.focus()}>
      <div ref={scrollerRef} className="nl-terminal__scroll">
        {entries.map((entry, index) => (
          <div key={index} className="nl-terminal__block">
            {entry.prompt ? <div className="is-hot">{entry.prompt}</div> : null}
            {entry.lines.map((line, lineIndex) =>
              line.href ? (
                <a
                  key={lineIndex}
                  href={line.href}
                  target={line.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`nl-terminal__line ${toneClass(line.tone)}`}
                >
                  {line.text || '\u00A0'}
                </a>
              ) : (
                <div key={lineIndex} className={`nl-terminal__line ${toneClass(line.tone)}`}>
                  {line.text || '\u00A0'}
                </div>
              ),
            )}
          </div>
        ))}
        <label className="nl-terminal__input-row">
          <span className="is-hot">{promptPrefix()}</span>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Terminal command"
            className="nl-terminal__input"
          />
          <span className="nl-cursor" aria-hidden>
            █
          </span>
        </label>
      </div>
    </div>
  )
}
