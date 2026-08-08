"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

interface CategoryFilterProps {
  categories: string[];
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "";
  const query = searchParams.get("q") ?? "";

  function setCategory(category: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    router.push(`/recipes${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setCategory("")}
        className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
          !activeCategory
            ? "bg-brand text-white shadow-md shadow-brand/25"
            : "bg-white text-stone-600 ring-1 ring-stone-200 hover:ring-brand/30 hover:text-brand-dark"
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setCategory(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            activeCategory === category
              ? "bg-brand text-white shadow-md shadow-brand/25"
              : "bg-white text-stone-600 ring-1 ring-stone-200 hover:ring-brand/30 hover:text-brand-dark"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export function CategoryPill({ category }: { category: string }) {
  return (
    <Link
      href={`/recipes?category=${encodeURIComponent(category)}`}
      className="inline-flex items-center rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sage-dark transition-colors hover:bg-sage/20"
    >
      {category}
    </Link>
  );
}
