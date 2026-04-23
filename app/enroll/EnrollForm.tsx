"use client";

import { useState } from "react";

export default function EnrollForm({ apiBase }: { apiBase: string }) {
  const [form, setForm] = useState({ name: "", email: "", notes: "" });
  const [status, setStatus] = useState<null | "idle" | "submitting" | "done">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch(`${apiBase}/api/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      setForm({ name: "", email: "", notes: "" });
    } catch (err) {
      console.error(err);
      setStatus("idle");
      alert("신청 실패");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 card" aria-live="polite" role="form" aria-label="Enroll form">
      <div className="form-field">
        <label className="form-label" htmlFor="enroll-name">이름</label>
        <input id="enroll-name" className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="enroll-email">이메일</label>
        <input id="enroll-email" type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="enroll-notes">메모 (선택)</label>
        <textarea id="enroll-notes" className="form-textarea" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      </div>
      <div>
        <button type="submit" className="btn-primary" disabled={status === "submitting"} style={{ borderRadius: "8px" }} aria-disabled={status === "submitting"}>
          {status === "submitting" ? "제출 중..." : "신청하기"}
        </button>
        {status === "done" && (<span className="ml-3 text-sm text-green-600" role="status">신청 접수 완료</span>)}
      </div>
    </form>
  );
}

