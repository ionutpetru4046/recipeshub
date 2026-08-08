"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

interface SearchBarProps {
  placeholder?: string;
  size?: "md" | "lg";
  defaultValue?: string;
}

export default function SearchBar({
  placeholder = "Search recipes...",
  size = "md",
  defaultValue = "",
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(defaultValue || searchParams.get("q") || "");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/recipes?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/recipes");
    }
  }

  const sizeClasses =
    size === "lg"
      ? "h-14 text-base shadow-lg shadow-brand/10"
      : "h-11 text-sm shadow-sm";

  return (
    <form onSubmit={handleSubmit} className="relative mx-auto w-full max-w-xl">
      <div className="relative">
        <svg
          className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 ${size === "lg" ? "h-5 w-5" : "h-4 w-4"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-2xl border border-stone-200 bg-white pl-12 pr-28 text-stone-900 placeholder:text-stone-400 transition-all focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 ${sizeClasses}`}
          aria-label="Search recipes"
        />

        <button
          type="submit"
          className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-dark ${
            size === "lg" ? "px-5 py-2.5 text-sm" : "px-4 py-2 text-xs"
          }`}
        >
          Search
        </button>
      </div>
    </form>
  );
}
