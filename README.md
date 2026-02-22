# Resume (React + TypeScript + Tailwind + Pretendard)

GitHub Pages 배포를 전제로 세팅된 이력서 프로젝트입니다.

## 포함된 설정

- React + TypeScript + Vite
- Tailwind CSS (`@tailwindcss/vite`)
- Pretendard 폰트 기본 적용 (`src/index.css`)
- GitHub Pages 배포 설정
  - `vite.config.ts`의 `base: '/resume/'`
  - `npm run deploy` (`gh-pages` 사용)
  - `.github/workflows/deploy.yml` (main push 시 자동 배포)

## 로컬 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## GitHub Pages 배포

1. `package.json`의 `homepage`에서 `<YOUR_GITHUB_USERNAME>`를 실제 계정으로 변경
2. 저장소 이름이 `resume`이 아니면 `vite.config.ts`의 `base`도 함께 변경
3. 아래 둘 중 하나로 배포

```bash
npm run deploy
```

또는 `main` 브랜치에 push하면 GitHub Actions가 자동으로 배포합니다.
