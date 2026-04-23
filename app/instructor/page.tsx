export default function InstructorPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="mx-auto max-w-4xl py-16 px-6">
        <h1 className="text-3xl font-bold mb-4">강사 소개</h1>
        <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-zinc-900">
          <h2 className="text-xl font-semibold">홍길동</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            클라우드/CI/CD 및 컨테이너 전문 엔지니어. 대규모 서비스의 인프라와
            배포 파이프라인 설계 경험 보유.
          </p>
          <ul className="mt-4 text-zinc-600 dark:text-zinc-400 list-disc ml-5">
            <li>경력: 8년</li>
            <li>주요 기술: Docker, Kubernetes, GitHub Actions, Terraform</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

