import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { email, links } from '../data/links'
import { careerDuration, profile } from '../data/profile'
import { pocamera, projects, type Project } from '../data/projects'
import { skills } from '../data/skills'
import { Apex, Artwork, RacingCar } from './Artwork'

const frames = [
  { id: 'top', label: '소개' },
  ...[...projects, pocamera].map((project) => ({ id: project.id, label: project.title })),
  { id: 'resume', label: '이력서' },
  { id: 'skills', label: '기술' },
  { id: 'contact', label: '연락처' },
]

function currentIndex() {
  return Math.max(
    0,
    frames.findIndex((frame) => '#' + frame.id === location.hash),
  )
}

function Poster({ project }: { project: Project }) {
  return (
    <a href={`#/projects/${project.id}`} className="project poster-link" draggable={false}>
      <div>
        {project.category && <span className="project-category">{project.category}</span>}
        <h2>
          {project.sheet?.headline.split('\n').map((line) => (
            <span className="line" key={line}>
              {line.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
            </span>
          ))}
        </h2>
        <p>{project.title}</p>
        {project.period && <span className="period">{project.period}</span>}
      </div>
      <Artwork id={project.id} />
      <span className="open" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timer)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      location.href = 'mailto:' + email
    }
  }
  return (
    <div className="contact">
      <h2>Contact</h2>
      {links
        .filter((link) => link.href !== '#/resume')
        .map(({ label, href }) => (
          <div key={label}>
            <a href={href}>{href.replace(/^(https?:\/\/|mailto:)/, '')} ↗</a>
            {href.startsWith('mailto:') && (
              <button onClick={copy} aria-live="polite">
                {copied ? '복사됨 ✓' : '복사'}
              </button>
            )}
          </div>
        ))}
    </div>
  )
}

function Skills() {
  const [selected, setSelected] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  function select(skill: string) {
    setSelected(selected === skill ? '' : skill)
    panel.current?.closest('.frame')?.scrollTo({ top: 0 })
  }
  const related = (skill: string) =>
    projects.filter((project) =>
      project.tech?.some((tech) => tech === skill || (skill === 'React' && tech === 'React 19')),
    )
  return (
    <div className="skills" ref={panel}>
      <h2>Skills</h2>
      <div className="related" aria-live="polite">
        {related(selected).map((project) => (
          <a key={project.id} href={`#/projects/${project.id}`}>
            {project.title} ↗
          </a>
        ))}
      </div>
      <dl>
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {items.map((item) =>
                related(item).length ? (
                  <button key={item} aria-pressed={selected === item} onClick={() => select(item)}>
                    {item}
                  </button>
                ) : (
                  <span key={item}>{item}</span>
                ),
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function canScrollCard(target: EventTarget | null, direction: number) {
  const card = target instanceof Element ? target.closest('.frame') : null
  if (!card || card.scrollHeight <= card.clientHeight) return false

  return direction > 0
    ? card.scrollTop + card.clientHeight < card.scrollHeight - 1
    : card.scrollTop > 0
}

export function HomeCanvas() {
  const [active, setActive] = useState(currentIndex)
  const stageRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; horizontal: boolean } | null>(null)
  const suppressClick = useRef(false)
  const [role, job] = profile.role.split(' ')

  const go = useCallback((index: number) => {
    if (!frames[index]) return
    history.replaceState(null, '', '#' + frames[index].id)
    setActive(index)
  }, [])

  useEffect(() => {
    const update = () => setActive(currentIndex())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    let lastWheelAt = -Infinity
    let distance = 0
    let gestureHandled = false

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey) return
      const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
      const delta = vertical ? event.deltaY : event.deltaX
      if (!delta) return

      const now = event.timeStamp
      const pixelScroll = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL
      if (now - lastWheelAt >= 180 || !pixelScroll) {
        distance = 0
        gestureHandled = false
      }
      // Trackpad momentum can outlast the transition, so wait for input to stop.
      lastWheelAt = now

      if (vertical && canScrollCard(event.target, delta)) {
        gestureHandled = true
        return
      }
      if (gestureHandled) return

      if (distance * delta < 0) distance = 0
      distance += delta * (pixelScroll ? 1 : 40)
      if (Math.abs(distance) < 24) return

      gestureHandled = true
      go(currentIndex() + Math.sign(distance))
    }
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const next = currentIndex() + (event.key === 'ArrowRight' ? 1 : -1)
      go(next)
      if (frames[next]) {
        requestAnimationFrame(() => {
          const frame = document.getElementById('poster-' + next)
          const target =
            frame?.querySelector<HTMLElement>('.poster-link') ?? frame
          target?.focus({ preventScroll: true })
        })
      }
    }
    window.addEventListener('wheel', wheel, { passive: true })
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', key)
    }
  }, [go])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    let swipe: { x: number; y: number; mode?: 'native' | 'carousel' } | null = null

    function startTouch(event: TouchEvent) {
      const touch = event.touches[0]
      swipe = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    }

    function moveTouch(event: TouchEvent) {
      if (!swipe || event.touches.length !== 1 || swipe.mode === 'native') return

      const touch = event.touches[0]
      const dx = swipe.x - touch.clientX
      const dy = swipe.y - touch.clientY
      if (!swipe.mode) {
        if (dx === 0 && dy === 0) return
        // Let the existing horizontal drag and any scrollable card handle their own gestures.
        swipe.mode =
          Math.abs(dy) > Math.abs(dx) && event.cancelable && !canScrollCard(event.target, dy)
            ? 'carousel'
            : 'native'
      }

      if (swipe.mode === 'carousel' && event.cancelable) {
        drag.current = null
        event.preventDefault()
      }
    }

    function endTouch(event: TouchEvent) {
      if (swipe?.mode === 'carousel') {
        const dy = swipe.y - event.changedTouches[0].clientY
        if (Math.abs(dy) > 42) go(currentIndex() + Math.sign(dy))
      }
      swipe = null
    }

    function cancelTouch() {
      swipe = null
    }

    stage.addEventListener('touchstart', startTouch, { passive: true })
    stage.addEventListener('touchmove', moveTouch, { passive: false })
    stage.addEventListener('touchend', endTouch, { passive: true })
    stage.addEventListener('touchcancel', cancelTouch, { passive: true })
    return () => {
      stage.removeEventListener('touchstart', startTouch)
      stage.removeEventListener('touchmove', moveTouch)
      stage.removeEventListener('touchend', endTouch)
      stage.removeEventListener('touchcancel', cancelTouch)
    }
  }, [go])

  function move(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    const element = event.currentTarget
    if (!start) {
      if (event.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.style.setProperty('--pointer', String(event.clientX / innerWidth - 0.5))
      }
      return
    }
    const dx = event.clientX - start.x
    if (!start.horizontal && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      start.horizontal = true
      element.setPointerCapture(event.pointerId)
      element.classList.add('dragging')
      suppressClick.current = true
    }
    if (start.horizontal) element.style.setProperty('--drag', dx + 'px')
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current
    drag.current = null
    event.currentTarget.classList.remove('dragging')
    event.currentTarget.style.removeProperty('--drag')
    if (!start?.horizontal || event.type === 'pointercancel') return
    const dx = start.x - event.clientX
    if (Math.abs(dx) > 42) go(active + Math.sign(dx))
  }

  const posters = [
    <div className="intro">
      <Apex />
      <h1>
        {profile.name}
        <span>{role}</span>
        {job}
        <em>.</em>
      </h1>
      <p>{profile.introduction}</p>
      <span className="period">경력 {careerDuration()}</span>
      <div className="quick">
        {links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label} ↗
          </a>
        ))}
      </div>
    </div>,
    ...[...projects, pocamera].map((project) => <Poster key={project.id} project={project} />),
    <a className="resume poster-link" href="#/resume">
      <h2>이력서</h2>
      <p>
        {profile.role} · {careerDuration()}
        <br />
        {profile.employment.company} · {profile.employment.start.replace('-', '.')} – 현재
      </p>
      <div className="sheets" aria-hidden="true" />
      <span className="open" aria-hidden="true">
        ↗
      </span>
    </a>,
    <Skills />,
    <Contact />,
  ]

  return (
    <div className="canvas" style={{ '--index': active, '--count': frames.length } as CSSProperties}>
      <nav className="map" aria-label="섹션 이동">
        <RacingCar />
        {frames.map(({ id, label }, i) => (
          <button
            key={id}
            id={'lap-' + i}
            aria-label={label}
            aria-current={active === i ? 'location' : undefined}
            onClick={() => go(i)}
          >
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div
        className="stage"
        ref={stageRef}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return
          suppressClick.current = false
          drag.current = { x: event.clientX, y: event.clientY, horizontal: false }
        }}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onPointerLeave={() => {
          if (!drag.current?.horizontal) drag.current = null
        }}
      >
        <div className="track">
          {frames.map(({ id, label }, i) => (
            <div
              key={id}
              id={'poster-' + i}
              className="frame"
              aria-label={label}
              role="group"
              tabIndex={-1}
              onClick={() => {
                if (active !== i) go(i)
              }}
            >
              <div inert={active !== i}>{posters[i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <span role="status">
          LAP {String(active + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
          <span className="visually-hidden">{frames[active].label}</span>
        </span>
        <button aria-label="이전" disabled={!active} onClick={() => go(active - 1)}>
          ←
        </button>
        <button aria-label="다음" disabled={active === frames.length - 1} onClick={() => go(active + 1)}>
          →
        </button>
      </div>
    </div>
  )
}
