export type Project = {
  id: string
  title: string
  category: string
  summary: string
  period?: string
  role?: string
  problem?: string
  constraints?: string
  decision?: string
  implementation?: string[]
  outcome?: string[]
  tech?: string[]
  improvements?: string
}

export const projects: Project[] = [
  {
    id: 'content',
    title: '학습 콘텐츠 제작·배포 체계 개선',
    category: '콘텐츠 제작 · 자동화',
    summary: '콘텐츠 제작팀의 편집 도구를 구축하고, 외주 분리 작업부터 릴리스 검증까지 자동화했습니다.',
    role: '사내 콘텐츠 제작팀이 사용하는 신규 화면 3종의 프론트엔드 개발을 담당했습니다.',
    problem: '반복되는 콘텐츠 제작·편집 작업이 있었고, 콘텐츠 분리 작업은 외부 업체에 의뢰하고 있었습니다.',
    decision: '반복되는 제작 방식을 개선하기 위해 사내 제작·편집 도구 도입을 제안했습니다.',
    implementation: [
      '영상과 인터랙션을 조합하고 재생 구간과 버튼 동작을 설정하는 편집·미리보기 기능을 구현했습니다.',
      '외부 업체에 의뢰하던 콘텐츠 분리 작업을 사내 자동화 도구로 전환했습니다.',
      '운영 파일과 브랜치의 체크섬을 비교하는 Claude Code 스킬을 제작했습니다.',
    ],
    outcome: ['콘텐츠 분리 작업을 사내에서 수행할 수 있게 됐습니다.', '체크섬 비교 결과를 릴리스 PR에 정리해 배포 대상 파일을 확인할 수 있게 했습니다.'],
    tech: ['React', 'TypeScript', 'Automation', 'Claude Code'],
  },
  {
    id: 'learning',
    title: '글로벌 학습 앱과 학습 이력 동기화',
    category: '글로벌 학습 · 모바일',
    summary: 'Flutter로 학생 앱의 주요 화면을 만들고, 기기를 교체해도 학습 완료 상태를 이어갈 수 있게 했습니다.',
    role: 'Flutter를 처음 접한 상태에서 학습하며 글로벌 학생 앱과 체험 앱의 개발·출시를 담당했습니다.',
    problem: '날짜 기준으로 저장하던 학습 이력을 학습 단위로 추적하고, 단말 변경 후에도 완료 상태를 유지해야 했습니다.',
    constraints: '서버와 기기에 각각 남아 있는 학습 이력을 단말 교체 시 함께 반영해야 했습니다.',
    decision: '저장 기준을 날짜에서 학습 단위로 변경하고, 서버와 기기의 기록을 비교해 병합했습니다.',
    implementation: [
      '메인 학습 카드, 시간표, 커리큘럼, 학습 결과, 콘텐츠 재생 화면을 구현했습니다.',
      'Next.js 웹과 Flutter 기반 Android WebView를 연동해 체험 앱을 개발했습니다.',
      'AWS Amplify 배포 환경을 구성하고 스토어 심사에 대응했습니다.',
    ],
    outcome: ['단말 교체 시 기존 학습 완료 상태가 유지되도록 했습니다.', '스토어 심사를 거쳐 앱을 출시했습니다.'],
    tech: ['Flutter', 'Next.js', 'TypeScript', 'AWS Amplify'],
  },
  {
    id: 'teacher',
    title: '신규 교사센터 단독 구축',
    category: '업무 도구 · 프론트엔드 설계',
    summary: '교사와 조직 관리에 필요한 프론트엔드를 설계하고 개발부터 운영까지 단독으로 담당했습니다.',
    role: '프론트엔드 설계, 개발, 운영을 단독으로 담당했습니다.',
    decision: '기존 교사센터의 업무 흐름을 분석해 신규 서비스의 기술 스택과 프로젝트 구조를 결정했습니다.',
    implementation: [
      'React 19, TypeScript, Vite 기반 개발 환경을 구성했습니다.',
      '회원 관리, 교사·조직 관리, 인증 기능을 구현했습니다.',
      'TanStack Query로 서버 상태를 관리하고 세션과 소켓 연결 상태는 Zustand로 분리했습니다.',
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand'],
  },
]

export const pocamera: Project & { appStoreUrl?: string } = {
  id: 'pocamera',
  title: 'Pocamera',
  category: '개인 프로젝트 · iOS',
  summary: '포토카드를 촬영 화면이나 앨범 사진 위에 합성하고 결과물을 저장할 수 있는 iOS 앱입니다.',
  role: '앱을 직접 개발했습니다.',
  outcome: ['App Store에 출시했습니다.'],
}

export const pocameraImages = [
  { label: '앱 아이콘 또는 시작 화면', file: 'launch.webp' },
  { label: '포토카드 등록', file: 'register.webp' },
  { label: '대표 포토카드 선택', file: 'select.webp' },
  { label: '카메라 합성', file: 'camera.webp' },
  { label: '앨범 이미지 합성', file: 'album.webp' },
  { label: '완성 결과 또는 갤러리', file: 'result.webp' },
]
