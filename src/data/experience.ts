import { profile } from './profile'
import { backoffice, content, learning, teacher, type Project } from './projects'

type Experience = {
  title: string
  period?: string
  id?: string
  items: string[]
  expandable?: boolean
}

function featured(project: Project): Experience {
  return {
    id: project.id,
    title: project.title,
    period: project.period,
    items: [
      project.summary,
      ...(project.role ? [project.role] : []),
      ...(project.decision ? [project.decision] : []),
      ...(project.implementation ?? []),
      ...(project.outcome ?? []),
    ],
  }
}

export const experience: Experience[] = [
  {
    title: '윙크 서비스 및 사내 백오피스 개발과 운영',
    period: profile.employment.start.replace('-', '.') + ' – 현재',
    items: [
      '국내 교육 서비스와 임직원 250명 이상이 사용하는 백오피스에서 회원, 결제, 배송, 상담, 학습 관리 기능을 개발하고 운영했습니다.',
      '현업의 개발 요청과 운영 피드백을 바탕으로 업무 흐름을 개선하고, 반복되는 UI 컴포넌트와 API 연동 구조를 공통화했습니다.',
      'Django 기반 상담 API 개발부터 프론트엔드 연동과 운영 배포까지 담당했습니다.',
    ],
  },
  featured(teacher),
  featured(backoffice),
  featured(content),
  featured(learning),
  {
    expandable: true,
    title: '윙크 화상 수업 및 학습 이력 관리',
    period: '2023.11 – 2026.08',
    items: [
      '학생과 교사가 같은 책을 보며 수업하는 독서 기능을 개발했습니다. 소켓으로 페이지 이동과 진행 상태를 동기화하고 재연결 시 수업 상태를 복구했습니다.',
      '학생 앱의 화상 수업과 통화 기능을 TypeScript와 React Hooks로 이식하고 구형 WebView의 라이브러리 호환 문제를 해결했습니다.',
      '교사 화면에 첫 번째 문제 세트의 결과만 표시되는 오류를 문항 번호별로 답안을 합쳐 저장하는 방식으로 수정하고 회귀 테스트 7건을 추가했습니다.',
    ],
  },
  {
    expandable: true,
    title: '윙크와 캐츠 서비스 전환 및 결제 기능 개발',
    period: '2022.06 – 2025.12',
    items: [
      '회원의 계약, 결제, 이용 상태로 서비스 전환 가능 여부를 검증하고 신청, 취소, 현황 관리와 예외 처리 기능을 개발했습니다.',
      '학부모가 직접 결제를 완료할 수 있도록 가상계좌 발급과 결제 링크 생성 기능을 개발했습니다.',
      '신규 상품에 대응할 때 반복되는 작업을 줄이기 위해 React Context와 TanStack Query로 결제, 전환, 재가입 화면의 상품·쿠폰 선택과 할인 계산을 공통화하고 서버의 상품 계층 데이터를 재사용했습니다.',
    ],
  },
]
