import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <section className="hero">
        <div className="container mx-auto max-w-6xl">
          <div style={{ flex: 1 }}>
            <h1 className="hero-title">실무 중심 DevOps 전문가 양성</h1>
            <p className="hero-sub">
              Next.js 기반의 프론트엔드 실습과 컨테이너·CI/CD 파이프라인을 통해
              배포 가능한 애플리케이션을 만들고 운영하는 실무 능력을 키웁니다.
            </p>
            <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href="/enroll" className="btn-primary">수강 신청</a>
              <a href="/course" className="inline-block" style={{ padding: "0.6rem 1rem", borderRadius: 10, border: "1px solid rgba(11,22,19,0.06)" }}>과정 보기</a>
            </div>

            <div className="features" aria-hidden>
              <div className="card">
                <strong>실습 중심</strong>
                <div className="text-zinc-600">핵심 개념을 실습으로 바로 적용</div>
              </div>
              <div className="card">
                <strong>컨테이너</strong>
                <div className="text-zinc-600">Docker 이미지 제작과 최적화</div>
              </div>
              <div className="card">
                <strong>CI/CD</strong>
                <div className="text-zinc-600">자동화된 빌드·테스트·배포 파이프라인</div>
              </div>
            </div>
          </div>
          <div style={{ width: 420, minWidth: 280, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div className="card" style={{ width: "100%", textAlign: "center" }}>
              <div style={{ height: 220, background: "linear-gradient(135deg, rgba(11,22,19,0.06), rgba(11,22,19,0.02))", borderRadius: 12 }} />
              <div style={{ marginTop: 12, color: "#23443d" }}>실습 데모 미리보기</div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl py-12 px-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">커리큘럼(예시)</h2>
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <div className="card">
              <strong>Module 1 — 환경 설정</strong>
              <div className="text-zinc-600">Node.js, Next.js 기본, 개발 환경 구성</div>
            </div>
            <div className="card">
              <strong>Module 2 — 컨테이너 기초</strong>
              <div className="text-zinc-600">Dockerfile, 이미지 빌드, 로컬 실행</div>
            </div>
            <div className="card">
              <strong>Module 3 — CI/CD</strong>
              <div className="text-zinc-600">GitHub Actions로 빌드/테스트/배포 자동화</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
