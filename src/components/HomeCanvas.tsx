import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from 'react'
import { email, links } from '../data/links'
import { careerDuration, profile } from '../data/profile'
import { pocamera, projects, type Project } from '../data/projects'
import { skills } from '../data/skills'

// 시트(프레임) 크기. CSS 는 --frame-width / --frame-height 로 이 값을 받는다.
const FRAME_WIDTH = 1400
const FRAME_HEIGHT = 820
const FRAME_STEP = FRAME_WIDTH + 40
// 미니맵: 선 20개(간격 10px) 위를 F1 카가 움직이고, 차 아래에 오는 선은 숨긴다.
const MINIMAP_LINES = 20
const LINE_PITCH = 10
const CAR_WIDTH = 60
const TRACKER_RANGE = (MINIMAP_LINES - 1) * LINE_PITCH - CAR_WIDTH
// 스크롤을 시작하면 이 배율까지 줌아웃한다.
const ZOOMED_SCALE = 0.64

// 홈 카드는 최소한의 정보(분류 · 경로 · 핵심 한 줄 · 열기 힌트)만 보여주고, 자세한 내용은 눌렀을 때 터미널 페이지에서 본다.
type FrameItem = { id: string; label: string; path: string; href?: string; project?: Project }

const frames: FrameItem[] = [
  { id: 'top', label: '소개', path: 'about' },
  ...[...projects, pocamera].map((project) => ({
    id: project.id, label: project.title, path: `projects/${project.id}`, href: `#/projects/${project.id}`, project,
  })),
  { id: 'resume', label: '이력서', path: 'resume', href: '#/resume' },
  { id: 'contact', label: '연락처', path: 'contact' },
  { id: 'skills', label: '기술', path: 'skills' },
]

const lap = (index: number) => `LAP ${String(index + 1).padStart(2, '0')}/${String(frames.length).padStart(2, '0')}`

// 미니맵 버튼: 프레임마다 차 중심이 오는 위치에 한 칸씩 둔다.
const JUMP_PITCH = TRACKER_RANGE / (frames.length - 1)

const externalLink = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

type Viewport = { baseScale: number; touch: boolean }

function getViewport(): Viewport {
  return {
    // 시트 좌우 50px, 위아래(미니맵 포함) 150px 여백을 남기고 화면에 맞춘다.
    baseScale: clamp(Math.min(window.innerWidth / (FRAME_WIDTH + 100), window.innerHeight / (FRAME_HEIGHT + 300)), 0.2, 1),
    // 터치 기기는 가로 스와이프(가로 스크롤), 그 외에는 세로 스크롤로 캔버스를 움직인다.
    touch: window.matchMedia('(pointer: coarse)').matches,
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// "*강조*" 표기를 포인트 색 강조로 바꾼다.
function renderHeadline(headline: string) {
  return headline.split('\n').map((line, lineIndex) => (
    <span key={lineIndex} className="heading-line">
      {line.split(/\*([^*]+)\*/).map((part, partIndex) => (partIndex % 2 ? <em key={partIndex}>{part}</em> : part))}
    </span>
  ))
}

function Frame({ index, label, kicker, path, href, onFocus, children }: {
  index: number
  label: string
  kicker: string
  path: string
  href?: string
  onFocus: (event: FocusEvent<HTMLElement>) => void
  children: ReactNode
}) {
  const bodyId = useId()
  const content = (
    <div className="frame-sheet">
      <div className="card-meta" aria-hidden="true">
        <span>{kicker}</span>
        <span>~/{path}</span>
      </div>
      <div className="card-body" id={bodyId}>{children}</div>
      {href && (
        <p className="card-open" aria-hidden="true">
          <kbd>Enter</kbd> open {path.split('/').at(-1)} <i className="card-cursor" />
        </p>
      )}
    </div>
  )
  const props = { className: 'frame', style: { left: index * FRAME_STEP }, onFocus }

  return href
    // 링크 이름은 카드 제목, 카드 내용은 설명으로 읽히게 한다.
    ? <a {...props} href={href} aria-label={label} aria-describedby={bodyId}>{content}</a>
    : <div {...props} tabIndex={-1}>{content}</div>
}

export function HomeCanvas({ hash }: { hash: string }) {
  const [{ baseScale, touch }, setViewport] = useState(getViewport)
  const [copiedAt, setCopiedAt] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const minimapRef = useRef<HTMLElement>(null)
  const trackerRef = useRef<SVGSVGElement>(null)
  const lapRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<number | null>(null)
  const appliedHashRef = useRef<string | null>(null)
  // 화면이 작아 기본 배율이 ZOOMED_SCALE 보다 작으면 줌아웃 없이 그 배율을 유지한다.
  const zoomedScale = Math.min(baseScale, ZOOMED_SCALE)
  const step = FRAME_STEP * zoomedScale
  const range = (frames.length - 1) * step

  useEffect(() => {
    // 새로고침 시 브라우저가 스크롤을 복원하면 배율이 중간값에 멈추므로, 위치는 직접 관리한다.
    window.history.scrollRestoration = 'manual'
    const handleResize = () => setViewport(getViewport())
    window.addEventListener('resize', handleResize)
    return () => {
      window.history.scrollRestoration = 'auto'
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const scrollToOffset = useCallback((offset: number, behavior: ScrollBehavior = 'auto') => {
    window.scrollTo({ [touch ? 'left' : 'top']: offset, behavior })
  }, [touch])

  // 스크롤 거리(px)를 그대로 가로 이동(px)으로 쓴다. 스크롤을 시작하면 기본 배율에서 ZOOMED_SCALE 까지 스프링으로 줌아웃하고,
  // 맨 앞으로 돌아오면 다시 기본 배율로 줌인한다. 리사이즈 시에는 보고 있던 프레임 위치를 유지한다.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const trackStyle = track.style
    const readOffset = () => (touch ? window.scrollX : window.scrollY)
    // 해시(#content 등)로 들어오면 그 프레임에서 시작하고, 그 외에는 보고 있던 위치(첫 진입은 맨 앞)를 유지한다.
    if (appliedHashRef.current !== hash) {
      appliedHashRef.current = hash
      const index = frames.findIndex(({ id }) => `#${id}` === hash)
      if (index >= 0) progressRef.current = index
    }
    const initialOffset = (progressRef.current ?? 0) * step
    const zoom = { value: initialOffset > 0 ? zoomedScale : baseScale, velocity: 0, target: 0 }
    zoom.target = zoom.value
    let frameId = 0
    let lastTime = 0

    function updateTargets(offset: number, reduced: boolean) {
      zoom.target = offset <= 0 ? baseScale : reduced ? zoomedScale : clamp(zoom.value - 1e-4 * offset, zoomedScale, baseScale)
      if (reduced) {
        zoom.value = zoom.target
        zoom.velocity = 0
      }
    }

    function render() {
      const offset = readOffset()
      trackStyle.transform = `translate(-50%, -50%) translateX(${-offset}px) scale(${zoom.value})`
      trackStyle.setProperty('--scale', String(zoom.value))
      const trackerX = range > 0 ? clamp(offset / range, 0, 1) * TRACKER_RANGE : 0
      if (trackerRef.current) trackerRef.current.style.transform = `translateX(${trackerX}px)`
      if (lapRef.current) lapRef.current.textContent = lap(clamp(Math.round(offset / step), 0, frames.length - 1))
      minimapRef.current?.querySelectorAll<HTMLElement>('.minimap-line').forEach((line, index) => {
        const lineX = index * LINE_PITCH
        line.style.opacity = lineX >= trackerX - 2 && lineX <= trackerX + CAR_WIDTH + 2 ? '0' : ''
      })
    }

    function animate(time: number) {
      // 프레임레이트가 낮아도 스프링이 출렁이지 않도록 1/120초 단위로 나눠 적분한다.
      let remaining = Math.min((time - (lastTime || time)) / 1000, 1 / 30)
      lastTime = time
      while (remaining > 0) {
        const dt = Math.min(remaining, 1 / 120)
        zoom.velocity += (-500 * (zoom.value - zoom.target) - 50 * zoom.velocity) * dt
        zoom.value += zoom.velocity * dt
        remaining -= dt
      }
      if (Math.abs(zoom.value - zoom.target) < 1e-4 && Math.abs(zoom.velocity) < 1e-3) {
        zoom.value = zoom.target
        zoom.velocity = 0
        frameId = 0
        lastTime = 0
      } else {
        frameId = requestAnimationFrame(animate)
      }
      render()
    }

    function handleScroll() {
      const offset = readOffset()
      progressRef.current = offset / step
      const reduced = prefersReducedMotion()
      updateTargets(offset, reduced)
      if (!reduced && !frameId) frameId = requestAnimationFrame(animate)
      render()
    }

    scrollToOffset(initialOffset)
    updateTargets(initialOffset, true)
    zoom.value = zoom.target = initialOffset > 0 ? zoomedScale : baseScale
    render()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frameId)
    }
  }, [baseScale, zoomedScale, step, range, touch, hash, scrollToOffset])

  // 위치는 위 layout effect가 맞추고, 여기서는 해당 프레임에 포커스만 옮긴다.
  useEffect(() => {
    const index = frames.findIndex(({ id }) => `#${id}` === hash)
    if (index < 0) return
    trackRef.current?.querySelectorAll<HTMLElement>('.frame')[index]?.focus({ preventScroll: true })
  }, [hash])

  useEffect(() => {
    if (!copiedAt) return
    const timer = window.setTimeout(() => setCopiedAt(0), 1600)
    return () => window.clearTimeout(timer)
  }, [copiedAt])

  function goTo(index: number) {
    scrollToOffset(index * step, prefersReducedMotion() ? 'auto' : 'smooth')
  }

  function handleFrameFocus(index: number) {
    return (event: FocusEvent<HTMLElement>) => {
      if (event.target.matches(':focus-visible')) goTo(index)
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedAt(Date.now())
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const career = careerDuration()
  const otherSkills = Object.values(skills).flat().filter((skill) => !profile.primarySkills.includes(skill))

  function renderCard({ id, project }: FrameItem) {
    if (project?.sheet) {
      return (
        <>
          <h2 className="card-headline">{renderHeadline(project.sheet.headline)}</h2>
          <p className="card-sub">{project.title}</p>
        </>
      )
    }
    if (id === 'top') {
      return (
        <>
          <h1 className="card-headline card-headline-large">{profile.name}<br /><em>{profile.role}</em></h1>
          <p className="card-sub">{profile.introduction}</p>
        </>
      )
    }
    if (id === 'resume') {
      return (
        <>
          <h2 className="card-headline">{profile.role}<br />경력 <em>{career}</em></h2>
          <p className="card-sub">{profile.employment.company} · {profile.employment.start.replace('-', '.')}부터 재직 중</p>
        </>
      )
    }
    if (id === 'contact') {
      return (
        <ul className="card-contacts">
          {links.filter(({ label }) => label !== '이력서').map(({ label, href }) => (
            <li key={label}>
              <span>{label}</span>
              {label === 'Email'
                ? (
                  <button type="button" aria-label={`Email 주소 복사 (${email})`} onClick={handleCopyEmail}>
                    {email}
                    <span className="email-swap" data-copied={copiedAt > 0} aria-hidden="true">
                      <span>복사</span>
                      <span>복사됨 ✓</span>
                    </span>
                  </button>
                )
                : <a href={href} {...externalLink(href)}>{href.replace(/^https?:\/\//, '')} <span aria-hidden="true">↗</span></a>}
            </li>
          ))}
        </ul>
      )
    }
    return (
      <>
        <h2 className="card-headline">{profile.primarySkills.join(' · ')}</h2>
        <p className="card-sub">{otherSkills.join(' · ')}</p>
      </>
    )
  }

  return (
    <div
      className="canvas"
      data-returning={hash ? true : undefined}
      style={touch ? { width: `calc(100vw + ${range}px)`, height: '100dvh' } : { height: `calc(100dvh + ${range}px)` }}
    >
      <nav ref={minimapRef} className="minimap" aria-label="섹션 이동">
        {Array.from({ length: MINIMAP_LINES }, (_, index) => <span key={index} className="minimap-line" aria-hidden="true" />)}
        {/* F1 car 아이콘: Skoll, game-icons.net (https://game-icons.net/1x1/skoll/f1-car.html), CC BY 3.0. viewBox로 여백을 잘라 사용 */}
        <svg ref={trackerRef} className="minimap-tracker" viewBox="26 194 460 124" width={CAR_WIDTH} aria-hidden="true">
          <path fill="currentColor" d="M355.975 292.25a24.82 24.82 0 1 0 24.82-24.81a24.84 24.84 0 0 0-24.82 24.81m-253-24.81a24.81 24.81 0 1 1-24.82 24.81a24.84 24.84 0 0 1 24.81-24.81zm-76.67-71.52h67.25l-13.61 49.28l92-50.28h57.36l1.26 34.68l32 14.76l11.74-14.44h15.62l3.16 16c137.56-13 192.61 29.17 192.61 29.17s-7.52 5-25.93 8.39c-3.88 3.31-3.66 14.44-3.66 14.44h24.2v16h-52v-27.48c-1.84.07-4.45.41-7.06.47a40.81 40.81 0 1 0-77.25 23h-204.24a40.81 40.81 0 1 0-77.61-17.67c0 1.24.06 2.46.17 3.67h-36z" />
        </svg>
        {frames.map(({ id, label }, index) => (
          <button
            key={id}
            type="button"
            className="minimap-jump"
            style={{ left: index * JUMP_PITCH + CAR_WIDTH / 2 - JUMP_PITCH / 2, width: JUMP_PITCH }}
            aria-label={`${label}(으)로 이동`}
            onClick={() => goTo(index)}
          />
        ))}
        <span ref={lapRef} className="minimap-lap" aria-hidden="true">{lap(0)}</span>
      </nav>
      <p className="icon-credit">
        F1 icon by <a href="https://game-icons.net/1x1/skoll/f1-car.html" target="_blank" rel="noopener noreferrer">Skoll</a>,{' '}
        <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>
      </p>
      <div className="canvas-stage">
        <div ref={trackRef} className="canvas-track" style={{ '--frame-width': `${FRAME_WIDTH}px`, '--frame-height': `${FRAME_HEIGHT}px` } as CSSProperties}>
          {frames.map((frame, index) => (
            <Frame
              key={frame.id}
              index={index}
              label={frame.label}
              kicker={frame.project?.category ?? frame.label}
              path={frame.path}
              href={frame.href}
              onFocus={handleFrameFocus(index)}
            >
              {renderCard(frame)}
              {frame.id === 'contact' && <p className="visually-hidden" role="status">{copiedAt ? '이메일 주소를 복사했습니다' : ''}</p>}
            </Frame>
          ))}
        </div>
      </div>
    </div>
  )
}
