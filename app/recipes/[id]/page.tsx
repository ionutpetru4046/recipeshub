import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryPill } from "@/components/CategoryFilter";
import FavoriteButton from "@/components/FavoriteButton";
import { getRecipeById } from "@/lib/api";

interface RecipeDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: RecipeDetailPageProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    return { title: "Recipe Not Found | RecipeHub" };
  }

  return {
    title: `${recipe.name} | RecipeHub`,
    description: `${recipe.name} — a ${recipe.category} recipe from ${recipe.area}`,
  };
}

export default async function RecipeDetailPage({ params }: RecipeDetailPageProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  const instructions = recipe.instructions
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/recipes"
        className="inline-flex items-center gap-1 text-sm font-medium text-stone-500 transition-colors hover:text-brand"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to recipes
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-stone-100 shadow-lg ring-1 ring-stone-200">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute right-4 top-4">
            <FavoriteButton recipeId={recipe.id} className="h-11 w-11" />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <CategoryPill category={recipe.category} />
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-stone-600">
              {recipe.area}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
            {recipe.name}
          </h1>

          {recipe.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand-dark"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {recipe.youtube && (
            <a
              href={recipe.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Watch on YouTube
            </a>
          )}

          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-stone-900">
              Ingredients
            </h2>
            <ul className="mt-4 divide-y divide-stone-100 rounded-2xl border border-stone-200 bg-white">
              {recipe.ingredients.map((ing, i) => (
                <li
                  key={`${ing.name}-${i}`}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <span className="font-medium text-stone-800">{ing.name}</span>
                  <span className="text-stone-500">{ing.measure}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-stone-900">
          Instructions
        </h2>
        <ol className="mt-6 space-y-4">
          {instructions.map((step, i) => (
            <li
              key={i}
              className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="leading-relaxed text-stone-700">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
