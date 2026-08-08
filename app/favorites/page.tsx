"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import RecipeCard from "@/components/RecipeCard";
import { getRecipesByIds } from "@/lib/api";
import { getFavoriteIds } from "@/lib/favorites";
import type { RecipeSummary } from "@/types/recipe";

export default function FavoritesPage() {
  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const ids = getFavoriteIds();
      if (ids.length === 0) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      const data = await getRecipesByIds(ids);
      setRecipes(data);
      setLoading(false);
    }

    load();

    function handleChange() {
      load();
    }

    window.addEventListener("favorites-changed", handleChange);
    return () => window.removeEventListener("favorites-changed", handleChange);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
        My Favorites
      </h1>
      <p className="mt-2 text-stone-600">
        Recipes you&apos;ve saved for later
      </p>

      {loading ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200">
              <div className="aspect-[4/3] bg-stone-200" />
              <div className="space-y-2 p-4">
                <div className="h-3 w-16 rounded bg-stone-200" />
                <div className="h-5 w-3/4 rounded bg-stone-200" />
              </div>
            </div>
          ))}
        </div>
      ) : recipes.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white py-20 text-center">
          <span className="text-6xl">💔</span>
          <h2 className="mt-4 font-display text-xl font-semibold text-stone-900">
            No favorites yet
          </h2>
          <p className="mt-2 max-w-sm text-stone-500">
            Tap the heart on any recipe to save it here for quick access later.
          </p>
          <Link
            href="/recipes"
            className="mt-6 inline-flex rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Browse Recipes
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
