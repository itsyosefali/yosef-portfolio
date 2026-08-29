import type { ReactNode } from 'react'

export function Panel({
  title,
  children,
  className = '',
  bodyClassName = '',
  footer,
}: {
  title: string
  children: ReactNode
  className?: string
  bodyClassName?: string
  footer?: ReactNode
}) {
  return (
    <section className={`nl-panel ${className}`}>
      <header className="nl-panel__title">{title}</header>
      <div className={`nl-panel__body ${bodyClassName}`}>{children}</div>
      {footer ? <footer className="nl-panel__footer">{footer}</footer> : null}
    </section>
  )
}
