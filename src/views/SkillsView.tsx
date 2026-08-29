import { useEffect, useState } from 'react'
import { skillDiagnostics, renderBar } from '../data/skills'
import { Panel } from '../components/Panel'

export function SkillsView() {
  const [reveal, setReveal] = useState(0)

  useEffect(() => {
    setReveal(0)
    const id = window.setInterval(() => {
      setReveal((v) => {
        if (v >= 20) {
          window.clearInterval(id)
          return 20
        }
        return v + 1
      })
    }, 40)
    return () => window.clearInterval(id)
  }, [])

  return (
    <Panel title="YOSEFNET :: SYSTEM DIAGNOSTICS" className="nl-page">
      <div className="nl-diag">
        {skillDiagnostics.map((cat) => (
          <section key={cat.id} className="nl-diag__section">
            <h2>{cat.title}</h2>
            <div className="nl-dash-rule" />
            {cat.items.map((item) => {
              const level = Math.min(item.level, reveal)
              return (
                <div key={item.name} className="nl-diag__row">
                  <span className="nl-diag__name">{item.name}</span>
                  <span className="nl-diag__bar" aria-label={`${item.name} level ${item.level} of 20`}>
                    {renderBar(level)}
                  </span>
                </div>
              )
            })}
          </section>
        ))}
      </div>
    </Panel>
  )
}
