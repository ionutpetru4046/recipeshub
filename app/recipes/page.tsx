import { Suspense } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import RecipeCard from "@/components/RecipeCard";
import SearchBar from "@/components/SearchBar";
import {
  getCategories,
  getRecipesByCategory,
  searchRecipes,
} from "@/lib/api";

interface RecipesPageProps {
  searchParams: Promise<{ q?: string; category?: string }>;
}

export const metadata = {
  title: "Recipes | RecipeHub",
  description: "Browse and search thousands of delicious recipes",
};

async function RecipeResults({
  query,
  category,
}: {
  query?: string;
  category?: string;
}) {
  let recipes;

  if (query) {
    recipes = await searchRecipes(query);
    if (category) {
      recipes = recipes.filter((r) => r.category === category);
    }
  } else if (category) {
    recipes = await getRecipesByCategory(category);
  } else {
    recipes = await getRecipesByCategory("Chicken");
  }

  if (recipes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white py-16 text-center">
        <span className="text-5xl">🔍</span>
        <h3 className="mt-4 font-display text-xl font-semibold text-stone-900">
          No recipes found
        </h3>
        <p className="mt-2 max-w-sm text-stone-500">
          Try a different search term or browse another category.
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm text-stone-500">
        {recipes.length} recipe{recipes.length !== 1 ? "s" : ""} found
        {query && (
          <>
            {" "}
            for &ldquo;<span className="font-medium text-stone-700">{query}</span>&rdquo;
          </>
        )}
        {category && !query && (
          <>
            {" "}
            in <span className="font-medium text-stone-700">{category}</span>
          </>
        )}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}

function RecipeResultsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200">
          <div className="aspect-[4/3] bg-stone-200" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-16 rounded bg-stone-200" />
            <div className="h-5 w-3/4 rounded bg-stone-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const { q, category } = await searchParams;
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          {q ? "Search Results" : category ? category : "All Recipes"}
        </h1>
        <p className="mt-2 text-stone-600">
          {q
            ? "Find the perfect recipe from your search"
            : "Discover delicious meals from around the world"}
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <Suspense fallback={<div className="h-11 max-w-xl animate-pulse rounded-2xl bg-stone-200" />}>
          <SearchBar defaultValue={q} />
        </Suspense>

        <CategoryFilter categories={categories.map((c) => c.name)} />
      </div>

      <div className="mt-10">
        <Suspense
          key={`${q ?? ""}-${category ?? ""}`}
          fallback={<RecipeResultsSkeleton />}
        >
          <RecipeResults query={q} category={category} />
        </Suspense>
      </div>
    </div>
  );
}
