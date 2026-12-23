export type DiffLine = { kind: 'add' | 'del' | 'ctx'; text: string }

// headline 은 홈 카드의 핵심 한 줄(*강조* 는 포인트 색, \n 은 줄바꿈),
// diff 는 상세 페이지에 쓰는 '바꾸기 전(-) / 바꾼 뒤(+)' 로, 프로젝트 정보에 적힌 사실만 정리한 것이다.
export type ProjectSheet = {
  headline: string
  diff?: DiffLine[]
}

export type Project = {
  id: string
  title: string
  summary: string
  category?: string
  period?: string
  role?: string
  problem?: string
  constraints?: string
  decision?: string
  implementation?: string[]
  outcome?: string[]
  tech?: string[]
  improvements?: string
  sheet?: ProjectSheet
}

export const teacher: Project = {
  id: 'teacher',
  title: '하늘교육 교사센터 신규 구축',
  period: '2026.02 – 현재',
  summary: '기존 교사센터의 업무 흐름과 화면 구성을 분석해 신규 서비스의 기술 스택과 프로젝트 구조를 결정했습니다.',
  role: '기술 선정부터 개발과 운영까지 프론트엔드 전반을 단독으로 담당했습니다.',
  decision: '회원과 조직 데이터는 서버에서 조회하고, 로그인 세션과 소켓 연결 상태는 별도로 관리하도록 설계했습니다.',
  implementation: [
    'React 19, TypeScript, Vite로 개발 환경을 구성했습니다.',
    '회원 관리, 교사·조직 관리, 인증 기능을 구현했습니다.',
    'TanStack Query로 회원과 조직 데이터를 관리하고 세션과 소켓 연결 상태는 Zustand로 분리했습니다.',
  ],
  tech: ['React 19', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand'],
  sheet: { headline: '기술 선정부터 운영까지\n교사센터 *단독 구축*' },
}

export const learning: Project = {
  id: 'learning',
  title: '윙크 글로벌 서비스 개발 및 운영',
  period: '2024.05 – 현재',
  summary: '학부모용 앱과 교사·임직원용 백오피스를 개발하고, Flutter 학생 앱과 해외 체험 앱을 구현했습니다.',
  role: 'Flutter를 처음 접해 학생 앱 화면을 개발하며 익혔고, 해외 체험 앱은 개발부터 배포 환경 구성과 출시까지 담당했습니다.',
  problem: '날짜를 기준으로 저장하던 학습 이력을 학습 단위별로 추적하고 기기를 교체해도 완료 상태를 유지해야 했습니다.',
  decision: '학습 단위별로 서버와 기기의 기록을 비교하고 병합하도록 저장 방식을 바꿨습니다.',
  implementation: [
    '학부모용 앱과 백오피스에 결제, 배송, 상담, 학습 관리 기능을 개발하고 현지 직원을 위한 다국어 지원을 적용했습니다.',
    'Flutter로 학생 앱의 메인 학습 카드, 시간표, 과목별 커리큘럼, 학습 결과 조회와 콘텐츠 재생 화면을 구현했습니다.',
    'Next.js 웹과 Flutter 기반 Android WebView를 연동해 해외 체험 앱을 개발했습니다.',
  ],
  outcome: [
    '단말 교체 후에도 기존 학습 완료 상태가 유지되도록 했습니다.',
    'AWS Amplify 배포 환경을 구성하고 스토어 심사에 대응해 해외 체험 앱을 출시했습니다.',
  ],
  tech: ['Flutter', 'Next.js', 'TypeScript', 'AWS Amplify'],
  sheet: {
    headline: '웹에서 *Flutter 앱*까지\n글로벌 학습 서비스 개발',
    diff: [
      { kind: 'del', text: '날짜별 학습 이력 저장' },
      { kind: 'add', text: '학습 단위별 저장 및 서버·기기 기록 병합' },
    ],
  },
}

export const content: Project = {
  id: 'content',
  title: '학습 콘텐츠 제작과 배포 체계 개선',
  period: '2026.02 – 2026.12',
  summary: '콘텐츠 제작과 편집 도구 도입을 직접 제안하고, 콘텐츠 분리 작업과 배포 파일 검증을 자동화했습니다.',
  role: '사내 콘텐츠 제작팀이 사용하는 신규 화면 3종의 프론트엔드 개발을 전담했습니다.',
  problem: '콘텐츠를 만들 때마다 비슷한 작업을 반복했고, 콘텐츠 분리는 외부 업체에 의뢰했습니다.',
  decision: '공통 실행기와 콘텐츠별 설정을 분리해 실제 제작에 적용했습니다.',
  implementation: [
    '영상과 인터랙션을 조합하고 재생 구간과 버튼 동작을 설정하는 편집·미리보기 기능을 구현했습니다.',
    '외주로 진행하던 콘텐츠 분리 작업을 사내 자동화 도구로 전환했습니다.',
    '운영 파일과 브랜치의 체크섬을 비교하는 Claude Code 스킬을 제작했습니다.',
  ],
  outcome: [
    '분리한 콘텐츠를 끝까지 실행해 학습 이력 이벤트를 검증했습니다.',
    '배포 누락, 사전 반영, 수동 변경, 캐시 갱신 결과를 릴리스 PR에 정리했습니다.',
  ],
  tech: ['React', 'TypeScript', 'Claude Code'],
  sheet: {
    headline: '콘텐츠 제작 도구와\n*배포 검증 자동화*',
    diff: [
      { kind: 'del', text: '콘텐츠 분리를 외부 업체에 의뢰' },
      { kind: 'add', text: '사내 도구로 콘텐츠 분리 자동화' },
    ],
  },
}

export const backoffice: Project = {
  id: 'backoffice',
  title: '백오피스 개발 기반 및 운영 안정화',
  period: '2026.07 – 현재',
  summary: '운영 중인 백오피스 5종에 역할 기반 접근 제어(RBAC)를 도입하고 권한 신청과 승인 화면을 개발했습니다.',
  role: '메뉴와 페이지의 접근 제어를 공통화하고 React와 Ant Design의 버전 전환을 주도했습니다.',
  problem: '기존 코드는 팀 이름으로 접근 여부를 판단했습니다.',
  decision: '서버에서 전달한 권한을 기준으로 메뉴와 페이지에 접근할 수 있는지 공통 모듈에서 판단하도록 통일했습니다.',
  implementation: [
    '역할별 접근 권한을 적용하고 사용자가 권한을 신청하고 담당자가 승인할 수 있는 화면을 구현했습니다.',
    'React 16을 18로, Ant Design 3을 4로 업그레이드했습니다.',
    'webpack과 SWC 기반 빌드 환경을 개선하고 Tailwind CSS를 적용했습니다.',
  ],
  outcome: ['버전 전환에 따른 회귀 오류를 점검하고 검수 항목을 문서화했습니다.'],
  tech: ['React', 'Ant Design', 'webpack', 'SWC', 'Tailwind CSS'],
  sheet: {
    headline: '*5개 백오피스*의\n권한 관리 체계 통합',
    diff: [
      { kind: 'del', text: '팀 이름을 기준으로 접근 판단' },
      { kind: 'add', text: '서버에서 전달한 권한으로 메뉴·페이지 접근 제어' },
    ],
  },
}

export const projects = [teacher, learning, content, backoffice]

export const pocamera: Project & { appStoreUrl?: string } = {
  id: 'pocamera',
  title: 'Pocamera',
  category: '개인 프로젝트',
  appStoreUrl: 'https://apps.apple.com/kr/app/포카메라/id6749476623',
  summary: '좋아하는 포토카드를 카메라 화면이나 앨범 사진에 올려 포카 인증샷을 만들 수 있는 iPhone 앱입니다.',
  role: '포토카드 등록부터 합성과 결과물 저장까지 직접 개발하고 App Store에 출시했습니다.',
  problem: '포카 인증샷을 남길 때마다 실물 카드를 챙겨야 하고, 이미 찍어 둔 사진에는 촬영할 때 놓친 포토카드를 함께 담기 어렵습니다.',
  decision: '촬영 전과 촬영 후 모두 사용할 수 있도록 실시간 카메라 모드와 앨범 사진 모드를 나눴습니다. 두 모드 모두 등록한 포토카드를 사진 위에 배치할 수 있습니다.',
  implementation: [
    '포토카드 등록·선택. 사용할 포토카드를 앱에 등록하고 합성할 카드를 선택할 수 있게 했습니다.',
    '카메라 합성. 실시간 촬영 화면 위에서 포토카드의 위치와 크기를 조절하고, 구도를 확인한 상태에서 촬영할 수 있게 했습니다.',
    '앨범 합성. 이미 찍어 둔 사진을 불러와 그 위에 포토카드를 배치하고 위치와 크기를 조절할 수 있게 했습니다.',
    '결과물 저장. 카메라나 앨범에서 합성한 사진을 저장할 수 있게 했습니다.',
  ],
  outcome: ['iPhone용 앱으로 App Store에 출시했습니다.'],
  sheet: {
    headline: '포토카드를\n*사진 위에* 합성',
  },
}

export const pocameraCover = { label: '대표 포토카드와 보관함', file: 'home.webp' }

export const pocameraImages = [
  { label: '포토카드 합성 소개', file: 'launch.webp' },
  { label: '포토카드 등록 안내', file: 'setup.webp' },
  { label: '카메라·앨범 모드 안내', file: 'modes.webp' },
  { label: '포토카드 위치·크기 조절 안내', file: 'adjust.webp' },
  { label: '포토카드 등록 화면', file: 'register.webp' },
  pocameraCover,
]
