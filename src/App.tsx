import { useEffect, useState } from 'react'
import { HomeCanvas } from './components/HomeCanvas'
import { PhoneImage } from './components/PhoneImage'
import { ReadingPage, type Section } from './components/ReadingPage'
import { experience } from './data/experience'
import { links } from './data/links'
import { careerDuration, profile } from './data/profile'
import { pocamera, pocameraImages, projects, type Project } from './data/projects'
import { skills } from './data/skills'

function List({ items }: { items: string[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  const isPersonal = project.id === pocamera.id
  const changes = project.sheet?.diff
  const hasComparison = changes?.some((line) => line.kind === 'del')
  const sections: (Section | false)[] = [
    {
      title: '개요',
      content: (
        <>
          {project.category && <span className="project-category">{project.category}</span>}
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {isPersonal && pocamera.appStoreUrl && (
            <p>
              <a className="link" href={pocamera.appStoreUrl}>
                Pocamera App Store에서 보기 ↗
              </a>
            </p>
          )}

          {(project.period || project.role) && (
            <dl className="meta">
              {project.period && (
                <>
                  <dt>기간</dt>
                  <dd>{project.period}</dd>
                </>
              )}
              {project.role && (
                <>
                  <dt>역할</dt>
                  <dd>{project.role}</dd>
                </>
              )}
            </dl>
          )}
        </>
      ),
    },
    (!!project.problem || !!project.constraints) && {
      title: '문제',
      content: (
        <>
          {project.problem && <p>{project.problem}</p>}
          {project.constraints && (
            <p>
              <strong>제약</strong> {project.constraints}
            </p>
          )}
        </>
      ),
    },
    (!!project.decision || !!hasComparison) && {
      title: '해결 과정',
      content: (
        <>
          {project.decision && <p>{project.decision}</p>}
          {!!hasComparison && (
            <div className="diff">
              {changes?.map((line) => (
                <p key={line.text} data-kind={line.kind}>
                  <span aria-hidden="true">
                    {line.kind === 'add' ? '+' : line.kind === 'del' ? '-' : ' '}
                  </span>
                  {line.kind !== 'ctx' && (
                    <span className="visually-hidden">{line.kind === 'del' ? '이전: ' : '이후: '}</span>
                  )}
                  {line.text}
                </p>
              ))}
            </div>
          )}
        </>
      ),
    },
    !!project.implementation?.length && { title: isPersonal ? '주요 기능' : '구현', content: <List items={project.implementation} /> },
    !!project.outcome?.length && { title: '결과', content: <List items={project.outcome} /> },
    !!project.tech?.length && {
      title: '사용 기술',
      content: (
        <p className="stack">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      ),
    },
    !!project.improvements && { title: '다시 한다면 개선할 점', content: <p>{project.improvements}</p> },
    isPersonal && {
      title: '앱 갤러리',
      content: (
        <>
          <div className="gallery">
            {pocameraImages.map((image) => (
              <figure key={image.file}>
                <PhoneImage {...image} />
                <figcaption>{image.label}</figcaption>
              </figure>
            ))}
          </div>
        </>
      ),
    },
  ]

  const all = [...projects, pocamera]
  const next = all[(all.indexOf(project) + 1) % all.length]
  return (
    <ReadingPage
      next={next}
      backHref={`#${project.id}`}
      sections={sections.filter((section) => section !== false)}
    />
  )
}

function Resume() {
  const sections: Section[] = [
    {
      title: '소개',
      content: (
        <>
          <h1>{profile.name}</h1>
          <p className="lead">
            {profile.role} · 경력 {careerDuration()}
          </p>
          <p>{profile.introduction}</p>
          {profile.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </>
      ),
    },
    {
      title: '경력',
      content: (
        <>
          <h3>
            {profile.employment.company}{' '}
            <span className="dim">
              {profile.employment.start.replace('-', '.')} – 재직 중 · {profile.employment.type}
            </span>
          </h3>
          {experience.map(({ id, title, period, items, expandable }) => (
            <div key={title} className="entry">
              {!expandable ? (
                <>
                  <h4>
                    {id ? (
                      <a className="link" href={`#/projects/${id}`}>
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </h4>
                  <p className="dim">{period}</p>
                  <List items={items} />
                </>
              ) : (
                <details>
                  <summary>
                    {title}
                    <span className="dim">{period}</span>
                  </summary>
                  <List items={items} />
                </details>
              )}
            </div>
          ))}
        </>
      ),
    },
    {
      title: '개인 프로젝트',
      content: (
        <div className="entry">
          <h3>
            <a className="link" href={`#/projects/${pocamera.id}`}>
              {pocamera.title}
            </a>
          </h3>
          <p>
            {pocamera.summary} {pocamera.outcome?.join(' ')}
          </p>
          {pocamera.appStoreUrl && (
            <a className="link" href={pocamera.appStoreUrl}>
              App Store에서 보기 ↗
            </a>
          )}
        </div>
      ),
    },
    {
      title: '학력 및 어학',
      content: (
        <>
          <p>{profile.education}</p>
          <p>{profile.language}</p>
        </>
      ),
    },
    {
      title: '기술',
      content: (
        <dl>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      title: '연락처',
      content: (
        <ul className="list contacts">
          {links
            .filter(({ label }) => label !== '이력서')
            .map(({ label, href }) => (
              <li key={label}>
                <span className="dim">{label}</span>{' '}
                <a className="link" href={href}>
                  {href.replace(/^(https?:\/\/|mailto:)/, '')}
                </a>
              </li>
            ))}
        </ul>
      ),
    },
  ]

  return (
    <ReadingPage
      backHref="#resume"
      actions={
        <a href={`${import.meta.env.BASE_URL}resume.pdf`} download="좌민경_프론트엔드_이력서.pdf">
          PDF 다운로드 ↓
        </a>
      }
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
    document.title = project
      ? `${project.title} | ${profile.name}`
      : `${profile.name} | ${resume ? '이력서' : '프론트엔드 포트폴리오'}`
    if (!hash || isHome) return
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [hash, isHome, project, resume])

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        본문으로 건너뛰기
      </a>
      <main id="main-content" tabIndex={-1}>
        {project ? (
          <ProjectDetail project={project} />
        ) : resume ? (
          <Resume />
        ) : missing ? (
          <ReadingPage
            backHref="#top"
            sections={[
              {
                title: '오류',
                content: (
                  <>
                    <h1>페이지를 찾을 수 없습니다</h1>
                    <p>
                      <a className="link" href="#top">
                        홈으로 돌아가기
                      </a>
                    </p>
                  </>
                ),
              },
            ]}
          />
        ) : (
          <HomeCanvas />
        )}
      </main>
    </>
  )
}

export default App
