import { useEffect, type CSSProperties, type ReactNode } from 'react'

// 상세 · 이력서 페이지의 한 섹션. file 은 왼쪽 파일 트리에 보이는 이름, command 는 섹션 머리의 명령어,
// title 은 스크린리더용 섹션 제목(명령어 줄은 장식이라 읽지 않는다).
export type TerminalSection = { file: string; command: string; title: string; content: ReactNode }

/**
 * 다크 터미널 모양의 읽기 페이지. 왼쪽 파일 트리로 섹션을 오가고, Esc 로 홈에 돌아간다.
 * 읽는 화면이라 타이핑은 첫 명령어 한 줄에만 짧게 쓰고 본문은 바로 보여준다.
 */
export function TerminalPage({ path, backHref, actions, sections }: {
  path: string
  backHref: string
  actions?: ReactNode
  sections: TerminalSection[]
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') window.location.hash = backHref
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [backHref])

  const sectionId = (file: string) => `file-${file.replace(/[^a-z0-9]/gi, '-')}`

  return (
    <div className="term-page">
      <header className="term-page-bar">
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="term-page-path">~/{path} — zsh</span>
        <span className="term-page-actions">
          {actions}
          <a href={backHref}><kbd>esc</kbd> 홈</a>
        </span>
      </header>
      <div className="term-page-body">
        <nav className="term-tree" aria-label="섹션">
          <p aria-hidden="true">{path}/</p>
          <ul>
            {sections.map(({ file }) => (
              <li key={file}>
                <a
                  href={`#${sectionId(file)}`}
                  onClick={(event) => {
                    // 해시 라우팅을 쓰므로 주소는 바꾸지 않고, 해당 섹션으로 포커스와 스크롤만 옮긴다.
                    event.preventDefault()
                    const target = document.getElementById(sectionId(file))
                    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    target?.focus({ preventScroll: true })
                    target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
                  }}
                >{file}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="term-page-main">
          {sections.map(({ file, command, title, content }, index) => (
            <section key={file} id={sectionId(file)} className="term-section" tabIndex={-1}>
              {/* 첫 섹션은 본문의 h1 이 제목 역할을 한다. */}
              {index > 0 && <h2 className="visually-hidden">{title}</h2>}
              <p className="term-page-command" aria-hidden="true">
                <b>$</b>{' '}
                {index === 0
                  ? <span className="term-typed" style={{ '--chars': command.length } as CSSProperties}>{command}</span>
                  : command}
              </p>
              <div className="term-section-content">{content}</div>
            </section>
          ))}
          <p className="term-page-command" aria-hidden="true"><b>$</b> <i className="term-cursor" data-blink /></p>
        </div>
      </div>
    </div>
  )
}
