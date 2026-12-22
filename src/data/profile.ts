export const profile = {
  name: '좌민경',
  role: 'Frontend Developer',
  introduction: '사용자와 운영자의 업무 흐름을 이해하고, 복잡한 기능을 유지보수 가능한 구조로 개선합니다.',
  primarySkills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  employment: { company: '단비교육', start: '2022-05' },
}

export function careerDuration(now = new Date()) {
  const [year, month] = profile.employment.start.split('-').map(Number)
  const months = (now.getFullYear() - year) * 12 + now.getMonth() + 2 - month
  return `${Math.floor(months / 12)}년 ${months % 12}개월`
}
