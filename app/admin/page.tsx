import AdminForm from "./AdminForm";

export default function AdminPage() {
  const apiBase = process.env.API_URL || "http://localhost:4000";
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="mx-auto max-w-3xl py-16 px-6">
        <h1 className="text-3xl font-bold mb-6">관리자 — 코스 추가</h1>
        <AdminForm apiBase={apiBase} />
      </main>
    </div>
  );
}

