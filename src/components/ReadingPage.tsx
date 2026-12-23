import { useEffect, type ReactNode } from 'react'

export type Section = { title: string; content: ReactNode }

export function ReadingPage({
  backHref,
  sections,
  actions,
  next,
}: {
  backHref: string
  sections: Section[]
  actions?: ReactNode
  next?: { id: string; title: string }
}) {
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') location.hash = backHref
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [backHref])

  return (
    <article className="reading">
      <header>
        <a href={backHref}>← 포트폴리오</a>
        {actions}
      </header>
      <div className="layout">
        {sections.length > 1 && (
          <nav aria-label="목차">
            {sections.map(({ title }, i) => (
              <button
                key={title}
                onClick={() => {
                  const section = document.getElementById('section-' + i)
                  section?.focus({ preventScroll: true })
                  section?.scrollIntoView()
                }}
              >
                {title}
              </button>
            ))}
          </nav>
        )}
        <div className="article-body">
          {sections.map(({ title, content }, i) => (
            <section key={title} id={'section-' + i} tabIndex={-1}>
              {i > 0 && <h2>{title}</h2>}
              {content}
            </section>
          ))}
          {next && (
            <a className="next" href={`#/projects/${next.id}`}>
              다음 프로젝트 <strong>{next.title} →</strong>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
