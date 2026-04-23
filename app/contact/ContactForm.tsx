"use client";

import { useState } from "react";

export default function ContactForm({ apiBase }: { apiBase: string }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<null | "idle" | "sending" | "sent">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("idle");
      alert("전송 실패");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 card" aria-live="polite" role="form" aria-label="Contact form">
      <div className="form-field">
        <label className="form-label" htmlFor="contact-name">이름</label>
        <input id="contact-name" className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="contact-email">이메일</label>
        <input id="contact-email" type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="contact-message">메시지</label>
        <textarea id="contact-message" className="form-textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
      </div>
      <div>
        <button type="submit" className="btn-primary" disabled={status === "sending"} style={{ borderRadius: "8px" }} aria-disabled={status === "sending"}>
          {status === "sending" ? "전송 중..." : "전송"}
        </button>
        {status === "sent" && (<span className="ml-3 text-sm text-green-600" role="status">전송 완료</span>)}
      </div>
    </form>
  );
}

