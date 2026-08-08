import Link from "next/link";
import Hero from "@/components/Hero";
import RecipeCard from "@/components/RecipeCard";
import { getCategories, getFeaturedRecipes } from "@/lib/api";

export default async function Home() {
  const [featured, categories] = await Promise.all([
    getFeaturedRecipes(8),
    getCategories(),
  ]);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900">
              Featured Recipes
            </h2>
            <p className="mt-2 text-stone-600">
              Hand-picked dishes to inspire your next meal
            </p>
          </div>
          <Link
            href="/recipes"
            className="hidden text-sm font-semibold text-brand hover:text-brand-dark sm:inline-flex sm:items-center sm:gap-1"
          >
            View all
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} priority={i < 4} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/recipes"
            className="inline-flex items-center gap-1 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            View all recipes
          </Link>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-stone-900">
              Browse by Category
            </h2>
            <p className="mt-2 text-stone-600">
              Find the perfect recipe for any occasion
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <Link
                key={category.name}
                href={`/recipes?category=${encodeURIComponent(category.name)}`}
                className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-cream p-4 transition-all hover:border-brand/30 hover:shadow-md"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm ring-1 ring-stone-100 transition-transform group-hover:scale-110">
                  {categoryEmoji(category.name)}
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 group-hover:text-brand-dark">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-stone-500">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-sage to-sage-dark px-8 py-12 text-center text-white sm:px-16">
          <h2 className="font-display text-3xl font-bold">Start your culinary journey</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/80">
            Save recipes you love, explore new cuisines, and never run out of
            dinner ideas again.
          </p>
          <Link
            href="/recipes"
            className="mt-8 inline-flex rounded-xl bg-white px-8 py-3 text-sm font-semibold text-sage-dark transition-colors hover:bg-cream"
          >
            Explore Recipes
          </Link>
        </div>
      </section>
    </>
  );
}

function categoryEmoji(name: string): string {
  const map: Record<string, string> = {
    Beef: "🥩",
    Chicken: "🍗",
    Dessert: "🍰",
    Lamb: "🍖",
    Miscellaneous: "🍽️",
    Pasta: "🍝",
    Pork: "🥓",
    Seafood: "🦐",
    Side: "🥗",
    Starter: "🥟",
    Vegan: "🥬",
    Vegetarian: "🥕",
    Breakfast: "🥞",
    Goat: "🐐",
  };
  return map[name] ?? "🍳";
}
