# 화면 설계 및 엔드포인트 사양

## 개요
- 프로젝트: DevOps 전문가 양성 코스 (Next.js + Docker)
- 목적: 강의 소개와 커리큘럼 제공, 수강 신청/문의 접수, CI/CD 실습용 참조 앱

## 화면 목록 (Routes)

- `/` — 홈 (Home)
  - 요약: 코스 제목, 소개 문구, 핵심 모듈 요약, CTA(수강신청/문의)
  - 구성요소: Hero, CourseOverview, CurriculumSummary, CTAButtons, Footer
  - 인터랙션: 수강신청 버튼 → 등록 모달 또는 `/enroll`

- `/course` — 과정 상세 (Course Details) (선택)
  - 요약: 과정 목적, 학습목표, 상세 커리큘럼, 일정 및 가격(옵션)
  - 구성요소: ModuleList, FAQ, InstructorCard, EnrollCTA

- `/curriculum` — 커리큘럼 전체 (Curriculum)
  - 요약: 주차별 세부 실습 항목(예: Module 1~4)
  - 구성요소: CurriculumTimeline, LessonCard

- `/instructor` — 강사 소개 (Instructor) (선택)
  - 요약: 강사 프로필, 경력, 연락처

- `/contact` — 문의 페이지 또는 모달 (Contact)
  - 요약: 문의 폼(이름, 이메일, 메시지), 전송 후 확인 메시지
  - 엔드포인트: POST `/api/contact`

- `/enroll` — 수강 신청 폼 (Enroll)
  - 요약: 수강자 정보 입력 및 확인, 결제 연동(옵션)
  - 엔드포인트: POST `/api/enroll`

## API 엔드포인트 (Next.js API routes)

- `GET /api/health`
  - 설명: 서비스 상태 확인(헬스체크)
  - 응답: 200 { status: "ok", uptime: <seconds> }

- `GET /api/curriculum`
  - 설명: 커리큘럼 데이터 반환(정적 또는 CMS 연동)
  - 응답 예: 200 [{ id, title, description, lessons: [{id,title,duration}] }]

- `POST /api/enroll`
  - 설명: 수강 신청 접수
  - 요청 바디: { name: string, email: string, courseId?: string, notes?: string }
  - 응답: 201 { success: true, enrollmentId: string }
  - 에러: 400 잘못된 입력, 500 서버 오류

- `POST /api/contact`
  - 설명: 문의 폼 전송
  - 요청 바디: { name, email, message }
  - 동작: 이메일 전송 또는 티켓 생성(외부 서비스 연동)
  - 응답: 200 { success: true }

## 데이터 계약(간단)

- CurriculumItem
  - id: string
  - title: string
  - description: string
  - lessons: Lesson[]

- Lesson
  - id: string
  - title: string
  - duration: string (예: "1h 30m")

- EnrollRequest
  - name: string
  - email: string
  - courseId?: string
  - notes?: string

## 정적 자산
- `/public/*` — 이미지, 로고, 폰트 등
- `/styles/*` — 전역 스타일 (Tailwind 사용으로 최소화)

## 권장 UI/UX 행동
- 모바일 우선 반응형 디자인
- 각 화면에 명확한 CTA (Enroll / Contact)
- 폼 제출 시 로딩 상태 및 에러/성공 메시지 제공

## 보안 및 운영 고려사항
- 입력 검증 및 CSRF 대비(Next.js 내장 또는 미들웨어 사용)
- rate limiting 필요 시 API 게이트웨이 적용
- 로그와 모니터링(health, error tracking)

## 확장 항목(향후)
- 로그인/관리자 페이지로 강의 콘텐츠 관리
- 결제 연동(Stripe 등)
- 다국어 지원(i18n)

