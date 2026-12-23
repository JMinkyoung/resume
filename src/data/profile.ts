export const profile = {
  name: '좌민경',
  role: 'Frontend Developer',
  introduction: 'React와 TypeScript를 중심으로 국내외 교육 서비스의 웹과 앱, 백오피스를 개발해 왔습니다.',
  overview: [
    '유료회원 최대 9만 명 규모의 윙크를 운영하며 신규 교사센터 구축, Flutter 앱 개발과 출시, 결제, 학습 이력, 권한 기능을 담당했습니다.',
    '사용자와 운영자의 업무 흐름에서 문제를 찾고, 반복되는 작업은 공통 구조와 자동화 도구로 개선해 왔습니다.',
  ],
  education: '동국대학교 컴퓨터공학과 학사 졸업 · 2016.03 – 2022.02',
  language: 'TOEIC 915점 · 2021.12',
  employment: { company: '단비교육', start: '2022-05', type: '정규직' },
}

export function careerDuration(now = new Date()) {
  const [year, month] = profile.employment.start.split('-').map(Number)
  const months = (now.getFullYear() - year) * 12 + now.getMonth() + 2 - month
  return `${Math.floor(months / 12)}년 ${months % 12}개월`
}
