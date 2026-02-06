import LinkInput from "@/components/LinkInput";

export default function HomePage() {
  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight">Pathify</h1>
      <p className="mt-3 text-neutral-600">
        Paste a YouTube tutorial → get a structured learning path + practice-first lessons.
      </p>

      <div className="mt-8">
        <LinkInput />
      </div>
    </main>
  );
}
