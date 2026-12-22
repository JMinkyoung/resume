# 좌민경 프론트엔드 포트폴리오

React, TypeScript, Vite, Tailwind CSS를 사용합니다.

```sh
npm ci
npm run dev
npm run build
npm run lint
npm run preview
```

GitHub Pages는 기존 GitHub Actions 워크플로에서 main 브랜치에 푸시할 때 `dist`를 배포합니다. Vite의 기본 경로는 `/resume/`입니다. 프로젝트 상세와 웹 이력서는 해시 경로를 사용하므로 링크를 직접 열거나 새로고침해도 GitHub Pages에서 같은 HTML을 제공합니다.

## 콘텐츠 편집

- `src/data/profile.ts`에서 프로필과 재직 시작월을 관리합니다. 경력은 시작월을 포함해 월 단위로 계산하며 홈과 이력서에서 공통으로 사용합니다.
- `src/data/projects.ts`에서 프로젝트 상세와 Pocamera 이미지 파일명, 선택적인 `appStoreUrl`, 프로젝트 요약(`sheet`: 홈 카드에 쓰는 핵심 한 줄 `headline`, 상세 페이지에 쓰는 전/후 비교 `diff`. diff 는 프로젝트 정보에 적힌 사실만 정리)을 관리합니다. 날짜나 검증 방식, 제약 조건, 개선점 등 확인이 필요한 항목은 자료를 확보한 뒤 추가합니다. 비어 있는 상세 항목은 화면에서 생략됩니다.
- `src/data/experience.ts`, `src/data/skills.ts`, `src/data/links.ts`에서 추가 경력과 기술, 연락처를 관리합니다.
- Pocamera 실화면은 `public/images/pocamera/`에 데이터에 등록된 파일명으로 추가합니다. 약 390 × 844 비율의 WebP를 권장합니다. 파일 추가 후 개발 서버를 재시작하거나 새로 빌드하면 카드와 갤러리에 반영됩니다.

## Credits

- 홈 미니맵의 F1 카 아이콘: [Skoll](https://game-icons.net/1x1/skoll/f1-car.html), game-icons.net, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). 여백을 잘라(viewBox 조정) 사용했습니다.
