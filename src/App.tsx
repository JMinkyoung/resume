import type { ReactNode } from "react";
import AccentUnderline from "./components/AccentUnderline";
import ProjectItem, { type ProjectItemData } from "./components/ProjectItem";

type ResumeSectionProps = {
  title?: string;
  first?: boolean;
  children: ReactNode;
};

type SkillGroup = {
  title: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "JavaScript",
    items: [
      "React/TypeScript 기반으로 권한·학습·운영 등 핵심 비즈니스 기능을 설계하고 고도화한 경험이 있습니다.",
      "Redux, React Query, Zustand를 상황에 맞게 선택해 데이터·상태 관리 구조를 구축하고 운영했습니다.",
      "복잡한 도메인 요구사항을 구조화해 유지보수 가능한 프론트엔드 아키텍처로 구현하는 데 익숙합니다.",
    ],
  },
  {
    title: "React",
    items: [
      "대규모 학습 서비스와 백오피스에서 React 기반 신규 기능 개발 및 유지보수를 담당했습니다.",
      "공통 컴포넌트와 API 구조를 정비해 신규 기능 개발 소요 시간을 약 33% 단축했습니다.",
      "운영 요구사항 변화에 맞춰 UI/UX를 지속적으로 개선하며 서비스 품질과 개발 생산성을 함께 높였습니다.",
    ],
  },
  {
    title: "Flutter",
    items: [
      "글로벌 서비스 준비 과정에서 Flutter 기반 앱 개발을 병행하며 웹 중심 서비스의 앱 전환을 수행했습니다.",
      "기존 웹 기반 학습 서비스를 Flutter로 재개발하며 오프라인 학습이 가능한 구조로 개선했습니다.",
      "앱 전환 과정에서 발생한 기술 이슈를 해결하며 안드로이드 환경에 맞는 구조로 안정화했습니다.",
    ],
  },
  {
    title: "Monitoring & Stability",
    items: [
      "Sentry, Google Analytics, Firebase Crashlytics 기반 모니터링으로 장애를 조기에 감지하고 대응했습니다.",
      "접근 불가능한 파일 참조 등 런타임 에러를 분석·수정해 치명적 에러 발생 빈도를 약 20% 감소시켰습니다.",
      "핵심 사용자 여정 중심으로 문제를 우선순위화해 서비스 신뢰성을 지속적으로 개선했습니다.",
    ],
  },
  {
    title: "Globalization",
    items: [
      "글로벌 학습 서비스 런칭 과정에서 다국어 지원 및 현지화 기능 개발을 담당했습니다.",
      "현지 직원과 국내 직원이 함께 사용하는 운영 흐름을 고려해 기능을 설계하고 개선했습니다.",
      "글로벌 서비스 확장 구간에서 신규 기능 개발과 안정화 작업을 병행했습니다.",
    ],
  },
  {
    title: "Deployment & Release",
    items: [
      "AWS Amplify 기반 프론트엔드 배포를 직접 운영하고 서비스 릴리즈를 관리했습니다.",
      "운영/스테이징 환경 분리와 브랜치 전략을 통해 QA 및 기획 검증 프로세스를 안정화했습니다.",
      "배포 파이프라인과 운영 환경을 정비해 변경 사항을 더 안전하게 반영할 수 있는 구조를 만들었습니다.",
    ],
  },
];

const workProjects: ProjectItemData[] = [
  {
    title: "윙크 글로벌 서비스 개발",
    period: "2022.05 - 진행 중",
    summary:
      "유아 대상 글로벌 학습 서비스와 교사·임직원용 백오피스 전반의 프론트엔드 개발을 담당했습니다.",
    techStack:
      "React, TypeScript, React Query, Tailwind CSS, AWS Amplify, Flutter",
    highlights: [
      "2025년 8월 기준 누적 회원 53,000명, 유료회원 3,500명 규모 서비스 확장에 기여했습니다.",
      "다국어 지원 및 현지화 기능을 구현해 국내/현지 운영 인력이 함께 사용하는 업무 흐름을 지원했습니다.",
      "AWS Amplify 기반 배포 환경을 운영하고, 운영/스테이징 분리로 QA·기획 검증 프로세스를 안정화했습니다.",
      "Sentry·Google Analytics·Firebase Crashlytics 모니터링으로 런타임 에러를 분석·수정해 안정성을 개선했습니다.",
      "웹 기반 학습 서비스를 Flutter 앱으로 전환하며 오프라인 학습이 가능한 구조를 구축했습니다.",
    ],
  },
  {
    title: "윙크 프리미엄 상품 독서 수업 개발",
    period: "2023.11 - 2024.01",
    summary:
      "학생과 선생님이 동일한 책 콘텐츠를 보며 실시간으로 수업할 수 있는 신규 기능을 개발했습니다.",
    techStack: "React, TypeScript, Socket",
    highlights: [
      "소켓 기반 양방향 동기화로 페이지 전환·진행 상태·인터랙션을 실시간 반영했습니다.",
      "연결 지연·끊김 상황을 고려한 재연결 및 상태 복구 로직으로 수업 중단을 최소화했습니다.",
      "실시간 통신 환경에서 수업 흐름이 끊기지 않도록 방어 로직을 설계해 안정성을 높였습니다.",
    ],
  },
  {
    title: "윙크 서비스에서 캐츠 서비스 전환 기능 개발",
    period: "2023.03 - 2023.05",
    summary:
      "기존 회원이 신규 서비스로 혼란 없이 이동할 수 있도록 전환 플로우와 관리 기능을 구현했습니다.",
    techStack: "React, TypeScript",
    highlights: [
      "전환 대상 회원 관리 기능을 개발해 운영팀이 전환 상태를 효율적으로 추적하도록 지원했습니다.",
      "비정상 회원 상태와 전환 실패 케이스 방어 로직을 구현해 전환 성공률 13%를 유지했습니다.",
      "서비스 연속성을 고려한 UI/UX 설계로 전환 과정의 사용자 이탈을 줄였습니다.",
    ],
  },
  {
    title: "윙크 서비스 결제 중복 쿠폰 기능 개발",
    period: "2022.08 - 2022.09",
    summary:
      "기존 단일 쿠폰 구조를 확장해 결제 시 사용자가 중복 쿠폰을 적용할 수 있는 기능을 개발했습니다.",
    techStack: "React, TypeScript",
    highlights: [
      "쿠폰 조합별 우선순위·유효성 검증·중복 사용 제한 등 복잡한 시나리오를 고려한 로직을 구현했습니다.",
      "결제 플로우에 안정적으로 통합해 오류 가능성을 줄이고 사용성을 개선했습니다.",
      "어드민에 중복 쿠폰 배포 기능을 추가해 운영 편의성과 업무 효율을 높였습니다.",
    ],
  },
  {
    title: "윙크 서비스 및 어드민 유지보수/신규 개발",
    period: "2022.05 - 진행 중",
    summary:
      "고객 서비스와 사내 어드민 전반의 기능 개선을 지속적으로 수행하며 운영 효율을 높였습니다.",
    techStack: "React, TypeScript, Redux, React Query, Zustand, Tailwind CSS",
    highlights: [
      "결제·쿠폰 등 핵심 기능 유지보수와 구조 개선으로 장애 발생 가능성을 낮췄습니다.",
      "임직원 피드백을 반영한 어드민 UI/UX 개선으로 내부 운영 사용성을 향상했습니다.",
      "공통 컴포넌트와 API 구조를 정비해 신규 기능 개발 소요 시간을 약 33% 단축했습니다.",
    ],
  },
];

const ResumeSection = ({
  title,
  first = false,
  children,
}: ResumeSectionProps) => {
  return (
    <section className={first ? "" : "border-t border-brand-red pt-9"}>
      <h1 className="text-3xl font-bold">
        <AccentUnderline>{title}</AccentUnderline>
      </h1>
      <div className="mt-4 text-slate-700">{children}</div>
    </section>
  );
};

const App = () => {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-8 sm:py-12 lg:px-10">
      <div className="space-y-8">
        <ResumeSection first>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.15rem]">
            안녕하세요,
            <br />
            저는 <AccentUnderline>프론트엔드 개발자</AccentUnderline>
            <br />
            <AccentUnderline>좌민경</AccentUnderline>입니다.
          </h1>
        </ResumeSection>

        <ResumeSection title="About Me">
          <div className="space-y-3 text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8">
            <p>
              4년 차 프론트엔드 개발자로, React/TypeScript 기반 대규모 학습
              서비스의 신규 기능 개발과 글로벌 서비스 런칭을 경험했습니다.
            </p>
            <p>
              글로벌 서비스 오픈 이후 Sentry·Google Analytics·Firebase
              Crashlytics 기반 모니터링을 통해 장애를 조기에 감지하고, 접근
              불가능한 파일 참조 등 런타임 에러 원인을 분석·수정하여 치명적 에러
              발생 빈도를 약 20% 감소시키며 핵심 사용자 여정의 안정성을
              개선했습니다.
            </p>
            <p>
              또한 결제·배송 등 비즈니스 핵심 기능을 고도화하여 결제 오류 및 CS
              발생 건수를 월 30건 감소시키며 서비스 성장을 지원했습니다.
            </p>
          </div>
        </ResumeSection>

        <ResumeSection title="Skills">
          <div className="space-y-5">
            {skillGroups.map((group) => (
              <article key={group.title}>
                <h3 className="text-lg font-bold text-slate-900">
                  <AccentUnderline color="cyan">{group.title}</AccentUnderline>
                </h3>
                <ul className="mt-1.5 space-y-0.5 text-[15px] leading-6 text-slate-700 sm:text-base sm:leading-7">
                  {group.items.map((item) => (
                    <li key={item} className="pl-4 -indent-4">
                      - {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Work Experience">
          <div className="space-y-6">
            <article className="space-y-2.5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-bold text-slate-900">단비교육</h3>
                <p className="text-sm font-semibold text-brand-cyan">
                  2022.05 - 재직 중 (3년 10개월)
                </p>
              </div>
              <p className="text-sm font-semibold text-slate-500">
                Frontend Developer · 정규직
              </p>
              <p className="text-[15px] leading-6 text-slate-700 sm:text-base sm:leading-7">
                국내 유료회원 최대 9만 명 규모 서비스와 사내 250명 이상이
                사용하는 백오피스의 프론트엔드 개발을 담당하며, 글로벌 서비스
                런칭 및 안정화까지 수행했습니다.
              </p>
            </article>

            <div className="space-y-12 border-t border-slate-200 pt-6 sm:space-y-14">
              {workProjects.map((project) => (
                <ProjectItem key={project.title} project={project} />
              ))}
            </div>
          </div>
        </ResumeSection>

        <ResumeSection title="Contact">
          <ul className="space-y-2.5 text-[15px] leading-7 text-slate-700">
            <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline">
              <span className="inline-block min-w-16 font-bold text-slate-900">
                Email
              </span>
              <span className="break-all">whk5817@gmail.com</span>
            </li>
            <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline">
              <span className="inline-block min-w-16 font-bold text-slate-900">
                GitHub
              </span>
              <span className="break-all">https://github.com/JMinkyoung</span>
            </li>
            <li className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline">
              <span className="inline-block min-w-16 font-bold text-slate-900">
                Blog
              </span>
              <span className="break-all">https://velog.io/@jminkyoung</span>
            </li>
          </ul>
        </ResumeSection>
      </div>
      <p className="mt-4 text-center text-xs text-slate-400 sm:text-sm">
        Copyright 2026. Jwa Minkyoung All rights reserved.
      </p>
    </main>
  );
};

export default App;
