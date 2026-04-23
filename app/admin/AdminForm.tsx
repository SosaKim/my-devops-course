'use client';

import { useState } from "react";

export default function AdminForm({ apiBase }: { apiBase: string }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [modulesText, setModulesText] = useState("");
  const [status, setStatus] = useState<null | "idle" | "submitting" | "done">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    const modules = modulesText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((m, i) => ({ id: `m${i + 1}`, title: m }));

    try {
      const res = await fetch(`${apiBase}/api/courses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, modules }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setTitle("");
      setDescription("");
      setModulesText("");
      // navigate to curriculum to show created course
      if (typeof window !== "undefined") window.location.href = "/curriculum";
    } catch (err) {
      console.error(err);
      setStatus("idle");
      alert("Failed to create course");
    }
  }

  return (
    <div className="p-6 card dark:bg-zinc-900" role="region" aria-labelledby="admin-form-heading">
      <h2 id="admin-form-heading" className="text-xl font-semibold mb-4">새 코스 추가 (Admin)</h2>
      <form onSubmit={handleSubmit} className="space-y-4" aria-live="polite">
        <div className="form-field">
          <label className="form-label" htmlFor="course-title">제목</label>
          <input id="course-title" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="course-desc">설명</label>
          <input id="course-desc" className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="course-modules">모듈 목록 (한 줄에 하나)</label>
          <textarea id="course-modules" className="form-textarea" value={modulesText} onChange={(e) => setModulesText(e.target.value)} placeholder="Module 1 title\nModule 2 title" />
        </div>
        <div>
          <button type="submit" className="btn-primary" disabled={status === "submitting"} style={{ borderRadius: "8px" }} aria-disabled={status === "submitting"}>
            {status === "submitting" ? "제출 중..." : "코스 생성"}
          </button>
          {status === "done" && (<span className="ml-3 text-sm text-green-600" role="status">생성 완료</span>)}
        </div>
      </form>
    </div>
  );
}

