import { useEffect, useState } from 'react'
import { PhoneImage } from './components/PhoneImage'
import { moveCard, resetCard } from './components/cardMotion'
import { ProjectVisual } from './components/ProjectVisual'
import { experience } from './data/experience'
import { links } from './data/links'
import { careerDuration, profile } from './data/profile'
import { pocamera, pocameraImages, projects, type Project } from './data/projects'
import { skills } from './data/skills'

const navItems = [
  { id: 'top', label: '홈', icon: '⌂' },
  { id: 'work', label: '프로젝트', icon: '▤' },
  { id: 'skills', label: '기술', icon: '✦' },
  { id: 'contact', label: '연락처', icon: '↗' },
]

function ContactLinks({ full = false }: { full?: boolean }) {
  return (
    <ul className={full ? 'contact-links' : 'quick-links'}>
      {links.map(({ label, href, value }) => (
        <li key={label}>
          <a href={href}>
            <strong>{label}</strong>
            {full && <span>{value}</span>}
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function SkillTags({ items }: { items?: string[] }) {
  if (!items?.length) return null
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function ProjectCard({ project, highlighted, headingLevel: Heading }: { project: Project; highlighted: boolean; headingLevel: 'h2' }) {
  return (
    <article className={highlighted ? 'card-wrap highlighted' : 'card-wrap'}>
      <div className="project-card" onPointerMove={moveCard} onPointerLeave={resetCard} onPointerCancel={resetCard}>
        <ProjectVisual id={project.id} />
        <div className="card-body">
          <p className="eyebrow">{project.category}</p>
          <Heading><a className="stretched-link" href={`#/projects/${project.id}`}>{project.title}</a></Heading>
          <p>{project.summary}</p>
          <SkillTags items={project.tech} />
          <span className="card-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  )
}

function ExperienceList() {
  return <ul className="experience-list">{experience.map((item) => <li key={item}>{item}</li>)}</ul>
}

function usesSkill(project: Project, skill?: string) {
  return project.tech?.some((item) => item === skill || (skill === 'React' && item === 'React 19'))
}

function Showcase({ matches }: { matches: Project[] }) {
  const slides = [profile.name, ...projects.map(({ title }) => title), pocamera.title]
  const [active, setActive] = useState(0)

  function select(index: number) {
    setActive(Math.max(0, Math.min(slides.length - 1, index)))
  }

  return (
    <section
      className="showcase"
      id="top"
      tabIndex={-1}
      aria-label="소개와 대표 프로젝트"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        const next = Math.max(0, Math.min(slides.length - 1, active + (event.key === 'ArrowRight' ? 1 : -1)))
        select(next)
        document.getElementById(`slide-control-${next}`)?.focus()
      }}
    >
      <div className="showcase-pager" aria-label="포스터 선택">
        {slides.map((title, index) => (
          <button
            id={`slide-control-${index}`}
            key={title}
            type="button"
            aria-label={title}
            aria-current={active === index ? 'true' : undefined}
            aria-controls={`slide-${index}`}
            onClick={() => select(index)}
          ><span /></button>
        ))}
      </div>
      <div className="showcase-window">
        <div className="showcase-track" style={{ '--slide-index': active } as React.CSSProperties}>
          <div className="showcase-slide" id="slide-0" inert={active !== 0}>
            <div className="intro-poster">
              <div className="poster-graphic" aria-hidden="true"><i /><i /><i /></div>
              <div className="poster-copy">
                <h1>{profile.name}<span className="accent">.</span><span className="poster-role">{profile.role}</span></h1>
                <p className="intro">{profile.introduction}</p>
                <p className="hero-meta">프론트엔드 경력 <strong>{careerDuration()}</strong></p>
                <SkillTags items={profile.primarySkills} />
                <ContactLinks />
                <button className="work-cta" type="button" onClick={() => {
                  select(1)
                  document.getElementById('slide-control-1')?.focus()
                }}>대표 프로젝트 보기 <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </div>
          {projects.map((project, index) => (
            <div key={project.id} id={`slide-${index + 1}`} className="showcase-slide" inert={active !== index + 1}>
              <ProjectCard project={project} highlighted={matches.includes(project)} headingLevel="h2" />
            </div>
          ))}
          <div className="showcase-slide" id="slide-4" inert={active !== 4}>
            <article className="personal-card">
              <div className="personal-art"><PhoneImage {...pocameraImages[0]} /></div>
              <div className="personal-copy">
                <p className="eyebrow">{pocamera.category}</p>
                <h2><a className="stretched-link" href="#/projects/pocamera">{pocamera.title}</a></h2>
                <p>{pocamera.summary} 직접 개발해 App Store에 출시했습니다.</p>
                <span className="personal-cta" aria-hidden="true">프로젝트 보기 ↗</span>
              </div>
            </article>
          </div>
        </div>
      </div>
      <div className="showcase-caption">
        <p aria-live="polite">{slides[active]}</p>
        <div className="showcase-arrows">
          <button type="button" aria-label="이전 포스터" disabled={active === 0} onClick={() => select(active - 1)}>←</button>
          <button type="button" aria-label="다음 포스터" disabled={active === slides.length - 1} onClick={() => select(active + 1)}>→</button>
        </div>
      </div>
    </section>
  )
}

function Home() {
  const [selectedSkill, setSelectedSkill] = useState<string>()
  const matches = projects.filter((project) => usesSkill(project, selectedSkill))

  return (
    <>
      <Showcase matches={matches} />
      <section className="page-section work-index" id="work" tabIndex={-1} aria-labelledby="work-title">
        <h2 id="work-title">대표 프로젝트</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.id} className={matches.includes(project) ? 'index-highlight' : undefined}>
              <a href={`#/projects/${project.id}`}><span>{project.title}</span><span aria-hidden="true">↗</span></a>
            </li>
          ))}
          <li><a href="#/projects/pocamera"><span>{pocamera.title}</span><span aria-hidden="true">↗</span></a></li>
        </ul>
      </section>
      <section className="page-section compact" aria-labelledby="experience-title">
        <p className="eyebrow">Additional Experience</p>
        <h2 id="experience-title">추가 경력</h2>
        <ExperienceList />
      </section>

      <section className="page-section compact" id="skills" tabIndex={-1} aria-labelledby="skills-title">
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">기술 스택</h2>
        <dl className="skills-list">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.map((item) => {
                const used = projects.some((project) => usesSkill(project, item))
                return used
                  ? <button type="button" key={item} aria-pressed={selectedSkill === item} onClick={() => setSelectedSkill(selectedSkill === item ? undefined : item)}>{item}</button>
                  : <span key={item}>{item}</span>
              })}</dd>
            </div>
          ))}
        </dl>
        <p className="skill-result" role="status">
          {selectedSkill && `${selectedSkill} 관련 프로젝트 ${matches.length}개`}
        </p>
        {selectedSkill && <a className="text-link" href="#work">강조된 프로젝트 보기 ↑</a>}
      </section>

      <section className="page-section contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">연락처</h2>
        <ContactLinks full />
      </section>
    </>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  const isPersonal = project.id === pocamera.id
  const sections = [
    ['프로젝트 개요', project.summary],
    ['기간', project.period],
    ['담당 역할', project.role],
    ['기존 문제', project.problem],
    ['제약 조건', project.constraints],
    ['검토한 방법과 선택 이유', project.decision],
    ['직접 구현한 내용', project.implementation],
    ['결과와 검증 방식', project.outcome],
    ['사용 기술', project.tech?.length ? <SkillTags items={project.tech} /> : undefined],
    ['다시 진행한다면 개선할 점', project.improvements],
  ] as const

  return (
    <article className="detail">
      <a className="back-link" href="#work">← 프로젝트 목록</a>
      <header className="detail-header">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}<span className="accent">.</span></h1>
      </header>
      {!isPersonal && <ProjectVisual id={project.id} />}
      <div className="detail-body">
        {sections.map(([heading, content]) => content && (
          <section key={heading} className="detail-section">
            <h2>{heading}</h2>
            {typeof content === 'string' ? <p>{content}</p> : Array.isArray(content) ? <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul> : content}
          </section>
        ))}
        {isPersonal && (
          <section className="gallery">
            <h2>앱 갤러리</h2>
            <div className="gallery-grid">
              {pocameraImages.map((image) => <figure key={image.file}><PhoneImage {...image} /><figcaption>{image.label}</figcaption></figure>)}
            </div>
            {pocamera.appStoreUrl && <a className="text-link" href={pocamera.appStoreUrl}>Pocamera App Store에서 보기 ↗</a>}
          </section>
        )}
      </div>
    </article>
  )
}

function Resume() {
  return (
    <article className="detail resume">
      <a className="back-link" href="#top">← 포트폴리오</a>
      <header className="detail-header">
        <p className="eyebrow">이력서</p>
        <h1>{profile.name}</h1>
        <p>{profile.role} · {careerDuration()}</p>
        <p>{profile.introduction}</p>
        <button className="print-button" onClick={() => window.print()}>이력서 인쇄 · PDF 저장</button>
      </header>
      <ContactLinks />
      <section className="detail-section">
        <h2>경력</h2>
        <p><strong>{profile.employment.company}</strong> · {profile.employment.start.replace('-', '.')} – 재직 중</p>
        {projects.map((project) => (
          <section key={project.id}>
            <h3><a href={`#/projects/${project.id}`}>{project.title}</a></h3>
            {project.period && <p>{project.period}</p>}
            <p>{project.summary}</p>
          </section>
        ))}
        <ExperienceList />
      </section>
      <section className="detail-section">
        <h2>개인 프로젝트</h2>
        <h3><a href="#/projects/pocamera">{pocamera.title}</a></h3>
        <p>{pocamera.summary} {pocamera.outcome?.join(' ')}</p>
      </section>
      <section className="detail-section">
        <h2>기술</h2>
        <SkillTags items={Object.values(skills).flat()} />
      </section>
    </article>
  )
}

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [section, setSection] = useState('top')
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
    const anchor = isHome && navItems.find(({ id }) => `#${id}` === hash)
    const target = document.getElementById(anchor ? anchor.id : 'main-content')
    if (hash) {
      target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    }
  }, [hash, isHome, project, resume])

  useEffect(() => {
    if (!isHome) return
    function updateSection() {
      const current = navItems.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140).at(-1)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setSection(atBottom ? 'contact' : current?.id ?? 'top')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [isHome])

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>본문으로 건너뛰기</a>
      {!isHome && <header className="masthead">
        <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">민</span>{profile.name}</a>
        <a className="header-resume" href={links[0].href}>이력서 <span aria-hidden="true">↗</span></a>
      </header>}
      <main id="main-content" className={isHome ? 'home-main' : undefined} tabIndex={-1}>
        {project ? <ProjectDetail project={project} /> : resume ? <Resume /> : missing ? (
          <div className="detail"><h1>페이지를 찾을 수 없습니다</h1><a className="back-link" href="#work">← 프로젝트 목록</a></div>
        ) : <Home />}
      </main>
      <footer className="footer">{profile.name} · {profile.role}</footer>
      <nav className="dock" aria-label="주요 메뉴">
        {navItems.map(({ id, label, icon }) => (
          <a key={id} href={`#${id}`} aria-current={isHome && section === id ? 'location' : project && id === 'work' ? 'true' : undefined}>
            <span aria-hidden="true">{icon}</span>{label}
          </a>
        ))}
      </nav>
    </>
  )
}

export default App
