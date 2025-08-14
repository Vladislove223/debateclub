import Link from "next/link";
export default function Page() {
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">Debate Club</h1>
      <p className="text-neutral-700">
        Spin up a structured debate: Pro, Con, Moderator, citations, and scored feedback.
      </p>
      <Link
        href="/debate"
        className="inline-block px-4 py-2 rounded-lg border border-neutral-300 hover:bg-neutral-100"
      >
        Start a Debate
      </Link>
    </main>
  );
}
