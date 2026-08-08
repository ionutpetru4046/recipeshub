import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand/10 via-cream to-sage/10">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(232,93,4,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(82,121,111,0.15) 0%, transparent 40%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-dark shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
            Discover thousands of delicious recipes
          </p>

          <h1 className="font-display text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Cook something{" "}
            <span className="bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">
              amazing
            </span>{" "}
            tonight
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-stone-600 sm:text-xl">
            Browse curated recipes from around the world. Save your favorites and
            find your next meal in seconds.
          </p>

          <div className="mt-10">
            <Suspense fallback={
              <div className="mx-auto h-14 max-w-xl animate-pulse rounded-2xl bg-white/60 shadow-lg" />
            }>
              <SearchBar size="lg" placeholder="Search pasta, chicken, dessert..." />
            </Suspense>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-stone-500">
            <span>Popular:</span>
            {["Pasta", "Chicken", "Dessert", "Seafood"].map((term) => (
              <Link
                key={term}
                href={`/recipes?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-stone-200 bg-white px-3 py-1 font-medium text-stone-700 transition-colors hover:border-brand/30 hover:bg-brand/5 hover:text-brand-dark"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
