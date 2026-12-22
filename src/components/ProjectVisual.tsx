const diagrams: Record<string, { label: string; steps: string[] }> = {
  content: { label: '편집 흐름', steps: ['영상', '재생 구간', '인터랙션'] },
  learning: { label: '학습 이력 동기화', steps: ['서버 기록', '기기 기록', '완료 상태'] },
  teacher: { label: '교사센터의 상태 관리', steps: ['서버 상태', '세션', '소켓'] },
}

export function ProjectVisual({ id }: { id: string }) {
  const diagram = diagrams[id]

  return (
    <div className={`project-visual visual-${id}`} aria-hidden="true">
      <div className="diagram">
        <div className="diagram-head"><span className="diagram-dot" />{diagram.label}<span className="diagram-menu">···</span></div>
        <div className="diagram-body">
          {diagram.steps.map((step, index) => (
            <div className={`diagram-step step-${index}`} key={step}>
              <span className="step-symbol">{['◇', '◫', '✓'][index]}</span>{step}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
