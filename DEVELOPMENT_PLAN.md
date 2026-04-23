# DevOps 전문가 양성 코스 — 개발 & 도커화 계획

목표
- Next.js(TypeScript) 기반 소개 페이지를 개발하고, Docker 이미지로 빌드하여 로컬 및 CI에서 배포 가능하도록 구성.

단계별 계획

1) 준비 및 요구정의
- 범위: 홈/과정소개/커리큘럼/문의
- 환경변수: NODE_ENV, PORT, API_URL

2) UI 설계 및 콘텐츠
- 간단한 와이어프레임 및 코스 콘텐츠(모듈/주차)

3) 개발 환경
- Next.js 프로젝트(이미 생성됨)
- Node 버전 고정(권장: 24)

4) 기본 기능 개발
- 홈 페이지, 커리큘럼 컴포넌트, 반응형 레이아웃

5) 도커화 (Dev)
- `docker-compose.yml`로 개발용 컨테이너(코드 마운트, 핫리로딩)

6) 도커화 (Prod)
- 멀티스테이지 `Dockerfile`로 빌드/런타임 분리 (이미 추가됨)
- `.dockerignore` 추가 (이미 추가됨)

7) 테스트 및 검증
- ESLint/Prettier, 간단한 단위/스모크 테스트

8) CI/CD
- GitHub Actions: lint + test (PR), build + image push (main)

9) 배포 및 운영
- Docker Hub / GHCR에 푸시, Vercel 또는 컨테이너 호스팅으로 배포 옵션 문서화

마일스톤
- M1 (프로토타입): UI 기본 구현 + 로컬 실행
- M2 (도커화): dev compose + prod Dockerfile 완료
- M3 (CI/CD): 이미지 빌드·푸시 자동화 및 배포

명령 참고
- 개발: `npm run dev`
- 빌드: `npm run build`
- 프로덕션 실행 (이미지 빌드 후): `docker build -t devops-course:local . && docker run -p 3000:3000 devops-course:local`

