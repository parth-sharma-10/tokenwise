import { Calculator } from "@/components/Calculator";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-stone-900">Tokenwise</h1>
        <p className="mt-2 text-lg text-stone-800">
          See what you could save on your LLM API bill. Every number comes from
          published prices.
        </p>
      </header>
      <Calculator />
    </main>
  );
}
