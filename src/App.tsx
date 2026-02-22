function App() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-14 sm:px-10">
      <header className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Frontend Engineer
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
          홍길동
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          React 기반 웹 제품을 개발하고 운영하는 프론트엔드 개발자입니다.
          사용자 경험과 성능 개선에 집중하며, 문제를 명확히 정의하고 빠르게
          해결합니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1">
            email@example.com
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            github.com/username
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Seoul, KR
          </span>
        </div>
      </header>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
        <h2 className="text-xl font-semibold text-slate-900">Experience</h2>
        <article className="mt-5 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-800">
              Example Company | Frontend Engineer
            </h3>
            <p className="text-sm text-slate-500">2023.01 - Present</p>
          </div>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
            <li>React + TypeScript 기반 신규 서비스 초기 개발 및 아키텍처 설계</li>
            <li>렌더링 최적화로 핵심 페이지 LCP 35% 개선</li>
            <li>공통 UI 컴포넌트 시스템 구축으로 개발 생산성 향상</li>
          </ul>
        </article>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
        <h2 className="text-xl font-semibold text-slate-900">Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Jest', 'Cypress'].map(
            (skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700"
              >
                {skill}
              </span>
            ),
          )}
        </div>
      </section>
    </main>
  )
}

export default App
