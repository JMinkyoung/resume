import { useEffect, useState } from 'react'
import { HomeCanvas } from './components/HomeCanvas'
import { PhoneImage } from './components/PhoneImage'
import { TerminalPage, type TerminalSection } from './components/TerminalPage'
import { experience } from './data/experience'
import { links } from './data/links'
import { careerDuration, profile } from './data/profile'
import { pocamera, pocameraImages, projects, type Project } from './data/projects'
import { skills } from './data/skills'

function List({ items }: { items: string[] }) {
  return <ul className="term-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function ProjectDetail({ project }: { project: Project }) {
  const isPersonal = project.id === pocamera.id
  const sections: (TerminalSection | false)[] = [
    {
      file: 'README.md',
      command: 'cat README.md',
      title: '개요',
      content: (
        <>
          <p className="term-kicker">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="term-lead">{project.summary}</p>
          {(project.period || project.role) && (
            <dl className="term-meta">
              {project.period && <><dt>기간</dt><dd>{project.period}</dd></>}
              {project.role && <><dt>역할</dt><dd>{project.role}</dd></>}
            </dl>
          )}
        </>
      ),
    },
    (!!project.problem || !!project.constraints) && {
      file: 'problem.md',
      command: 'cat problem.md',
      title: '기존 문제',
      content: (
        <>
          {project.problem && <p>{project.problem}</p>}
          {project.constraints && <p><strong>제약</strong> {project.constraints}</p>}
        </>
      ),
    },
    (!!project.decision || !!project.sheet?.diff.length) && {
      file: 'decision.md',
      command: 'cat decision.md && diff before.md after.md',
      title: '선택과 변화',
      content: (
        <>
          {project.decision && <p>{project.decision}</p>}
          {!!project.sheet?.diff.length && (
            <div className="term-diff">
              {project.sheet.diff.map((line) => (
                <p key={line.text} data-kind={line.kind}>
                  <span aria-hidden="true">{line.kind === 'add' ? '+' : line.kind === 'del' ? '-' : ' '}</span>
                  {line.kind !== 'ctx' && <span className="visually-hidden">{line.kind === 'del' ? '이전: ' : '이후: '}</span>}
                  {line.text}
                </p>
              ))}
            </div>
          )}
        </>
      ),
    },
    !!project.implementation?.length && { file: 'implementation.md', command: 'cat implementation.md', title: '직접 구현한 내용', content: <List items={project.implementation} /> },
    !!project.outcome?.length && { file: 'result.md', command: 'cat result.md', title: '결과', content: <List items={project.outcome} /> },
    !!project.tech?.length && {
      file: 'stack.txt',
      command: 'ls stack/',
      title: '사용 기술',
      content: <p className="term-stack">{project.tech.map((item) => <span key={item}>{item}</span>)}</p>,
    },
    !!project.improvements && { file: 'retro.md', command: 'cat retro.md', title: '다시 한다면 개선할 점', content: <p>{project.improvements}</p> },
    isPersonal && {
      file: 'gallery/',
      command: 'ls gallery/',
      title: '앱 갤러리',
      content: (
        <>
          <div className="term-gallery">
            {pocameraImages.map((image) => <figure key={image.file}><PhoneImage {...image} /><figcaption>{image.label}</figcaption></figure>)}
          </div>
          {pocamera.appStoreUrl && <p><a className="term-link" href={pocamera.appStoreUrl}>Pocamera App Store에서 보기 ↗</a></p>}
        </>
      ),
    },
  ]

  return <TerminalPage path={`projects/${project.id}`} backHref={`#${project.id}`} sections={sections.filter((section) => section !== false)} />
}

function Resume() {
  const sections: TerminalSection[] = [
    {
      file: 'whoami',
      command: 'whoami',
      title: '소개',
      content: (
        <>
          <h1>{profile.name}</h1>
          <p className="term-lead">{profile.role} · 경력 {careerDuration()}</p>
          <p>{profile.introduction}</p>
        </>
      ),
    },
    {
      file: 'experience.md',
      command: 'cat experience.md',
      title: '경력',
      content: (
        <>
          <h3>{profile.employment.company} <span className="term-dim">{profile.employment.start.replace('-', '.')} – 재직 중</span></h3>
          {projects.map((project) => (
            <div key={project.id} className="term-entry">
              <h4><a className="term-link" href={`#/projects/${project.id}`}>{project.title}</a></h4>
              {project.period && <p className="term-dim">{project.period}</p>}
              <p>{project.summary}</p>
            </div>
          ))}
          <h4>추가 경력</h4>
          <List items={experience} />
        </>
      ),
    },
    {
      file: 'side-project.md',
      command: 'cat side-project.md',
      title: '개인 프로젝트',
      content: (
        <div className="term-entry">
          <h3><a className="term-link" href={`#/projects/${pocamera.id}`}>{pocamera.title}</a></h3>
          <p>{pocamera.summary} {pocamera.outcome?.join(' ')}</p>
        </div>
      ),
    },
    {
      file: 'skills.txt',
      command: 'cat skills.txt',
      title: '기술',
      content: (
        <dl className="term-skills">
          {Object.entries(skills).map(([group, items]) => <div key={group}><dt>{group}</dt><dd>{items.join(' · ')}</dd></div>)}
        </dl>
      ),
    },
    {
      file: 'contact.txt',
      command: 'cat contact.txt',
      title: '연락처',
      content: (
        <ul className="term-list term-contacts">
          {links.filter(({ label }) => label !== '이력서').map(({ label, href }) => (
            <li key={label}><span className="term-dim">{label}</span> <a className="term-link" href={href}>{href.replace(/^(https?:\/\/|mailto:)/, '')}</a></li>
          ))}
        </ul>
      ),
    },
  ]

  return (
    <TerminalPage
      path="resume"
      backHref="#resume"
      actions={<button type="button" className="term-print" onClick={() => window.print()}>PDF 저장</button>}
      sections={sections}
    />
  )
}

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const project = [...projects, pocamera].find(({ id }) => hash === `#/projects/${id}`)
  const resume = hash === '#/resume'
  const missing = hash.startsWith('#/') && !resume && !project
  const isHome = !project && !resume && !missing

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.title = project ? `${project.title} | ${profile.name}` : `${profile.name} | ${resume ? '이력서' : '프론트엔드 포트폴리오'}`
    if (!hash || isHome) return
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [hash, isHome, project, resume])

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>본문으로 건너뛰기</a>
      <main id="main-content" tabIndex={-1}>
        {project ? <ProjectDetail project={project} /> : resume ? <Resume /> : missing ? (
          <TerminalPage
            path="404"
            backHref="#top"
            sections={[{
              file: 'error',
              command: `cd ${hash.slice(1)}`,
              title: '오류',
              content: <><h1>페이지를 찾을 수 없습니다</h1><p><a className="term-link" href="#top">홈으로 돌아가기</a></p></>,
            }]}
          />
        ) : <HomeCanvas hash={hash} />}
      </main>
    </>
  )
}

export default App
