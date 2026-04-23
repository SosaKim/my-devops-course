import ContactForm from "./ContactForm";

export default function ContactPage() {
  const apiBase = process.env.API_URL || "http://localhost:4000";
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <main className="mx-auto max-w-2xl py-16 px-6">
        <h1 className="text-3xl font-bold mb-4">문의하기</h1>
        <ContactForm apiBase={apiBase} />
      </main>
    </div>
  );
}
