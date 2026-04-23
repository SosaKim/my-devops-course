export default async function CurriculumPage() {
  const apiBase = process.env.API_URL || "http://localhost:4000";
  let courses = [];
  try {
    const res = await fetch(`${apiBase}/api/courses`, { cache: "no-store" });
    if (res.ok) {
      courses = await res.json();
    }
  } catch (e) {
    // swallow — render fallback
    courses = [];
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="mx-auto max-w-4xl py-16 px-6">
        <h1 className="text-3xl font-bold mb-6">커리큘럼</h1>
        <div className="space-y-4">
          {courses.length === 0 ? (
            <div className="p-4 bg-white rounded-lg shadow-sm dark:bg-zinc-900 text-zinc-600">
              아직 등록된 과정이 없습니다.
            </div>
          ) : (
            courses.map((c: any) => (
              <article
                key={c.id}
                className="p-4 bg-white rounded-lg shadow-sm dark:bg-zinc-900"
              >
              <h2 className="font-semibold">{c.title}</h2>
                {c.description && (
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {c.description}
                  </p>
                )}
                <div className="mt-3" style={{borderLeft: "4px solid var(--primary)", paddingLeft: "0.75rem"}}>
                </div>
                {Array.isArray(c.modules) && c.modules.length > 0 && (
                  <ul className="mt-3 list-disc ml-5 text-zinc-600 dark:text-zinc-400">
                    {c.modules.map((m: any, i: number) => (
                      <li key={i}>
                        {m.title} {m.duration ? `— ${m.duration}` : ""}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

