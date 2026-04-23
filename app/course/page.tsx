export default function CoursePage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="mx-auto max-w-4xl py-16 px-6">
        <h1 className="text-3xl font-bold mb-4">과정 상세</h1>
        <p className="text-zinc-700 dark:text-zinc-400 mb-6">
          이 과정은 Next.js 기반의 프론트엔드와 컨테이너화, CI/CD 실습을 포함한
          실무 중심의 DevOps 트랙입니다.
        </p>

        <section className="space-y-6">
          <div className="p-4 bg-white rounded-lg shadow-sm dark:bg-zinc-900">
            <h2 className="font-semibold">학습 목표</h2>
            <ul className="list-disc ml-5 mt-2 text-zinc-600 dark:text-zinc-400">
              <li>Next.js 앱 개발 및 배포</li>
              <li>Docker 이미지 작성 및 최적화</li>
              <li>CI 파이프라인 설계 및 자동화</li>
            </ul>
          </div>

          <div className="p-4 bg-white rounded-lg shadow-sm dark:bg-zinc-900">
            <h2 className="font-semibold">대상</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              프론트엔드 개발 경험이 있고 DevOps 스킬을 실무 수준으로 올리고 싶은
              개발자
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

