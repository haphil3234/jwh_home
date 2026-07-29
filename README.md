# 하종원 — 미디어 연구자 · 대중문화 비평가

개인 홈페이지입니다. 순수 HTML·CSS·JavaScript로만 구성되어 별도 빌드 없이
GitHub Pages에서 바로 배포됩니다.

## 구성

| 파일 | 설명 |
|------|------|
| `index.html` | 본문 — 소개 / 활동(A~F) / 링크 |
| `styles.css` | 스타일 — '공적 주파수 × 지식 네트워크' 콘셉트 |
| `script.js` | 히어로 지식 네트워크 + 웨이브폼, 스크롤 리빌, 모바일 메뉴 |
| `portrait.png` | 히어로 인물 사진 (원형·투명 배경 처리본) |

웹폰트(Gowun Batang, IBM Plex Sans KR, IBM Plex Mono)는 Google Fonts CDN에서
불러옵니다.

## 구조

- **01 소개** — 대표 문장, 소개 글, 학력 · 국내 강의 · 해외 연구
- **02 활동** — 여섯 영역(A~F). 각 영역을 '대외 활동'과 '연구 성과(저서·역서 / 논문)'로 정리
  - A 방송·영상 내러티브 분석
  - B 한류 및 글로벌 대중문화 연구
  - C 만화 비평 및 문화 현상 분석
  - D 수용자 주권 및 미디어 접근권
  - E 미디어 규제 및 심의 정책
  - F 커뮤니케이션 및 미디어 효과 연구
- **03 링크** — 국내외 학술단체 · 공영방송 · 미디어 접근성 기관

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다. 예: `ha-homepage`
2. 폴더의 모든 파일(`index.html`, `styles.css`, `script.js`, `portrait.png`,
   `README.md`, `.nojekyll`)을 저장소 최상위(root)에 올립니다.
   ```bash
   git init
   git add .
   git commit -m "하종원 홈페이지"
   git branch -M main
   git remote add origin https://github.com/<사용자명>/ha-homepage.git
   git push -u origin main
   ```
3. 저장소 → **Settings → Pages** → Source: `Deploy from a branch`,
   Branch: `main` / `/(root)` → 저장
4. 1~2분 뒤 `https://<사용자명>.github.io/ha-homepage/` 에서 공개됩니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000   # http://localhost:8000
```

## 수정 가이드

- **항목 추가/수정**: `index.html` 의 각 영역(A~F) 안 `<ul class="plainlist">`(대외 활동),
  `<ul class="worklist">`(저서·역서 / 논문)에서 편집합니다.
- **사진 교체**: `portrait.png` 를 정사각형(권장 760×760, 투명 배경 PNG)으로 교체.
- **색·글꼴**: `styles.css` 상단 `:root` 의 CSS 변수만 바꾸면 전체 반영.
- **링크 주소**는 각 기관 사정에 따라 바뀔 수 있으니 게시 전 확인을 권합니다.

## 접근성

- 키보드 포커스 표시, 본문 바로가기 링크
- `prefers-reduced-motion` 설정 시 애니메이션 자동 정지
- 시맨틱 구조 및 ARIA 레이블 적용
