import Image from "next/image";
import Link from "next/link";
import type { RecipeSummary } from "@/types/recipe";
import FavoriteButton from "./FavoriteButton";

interface RecipeCardProps {
  recipe: RecipeSummary;
  priority?: boolean;
}

export default function RecipeCard({ recipe, priority = false }: RecipeCardProps) {
  return (
    <article className="group relative">
      <Link href={`/recipes/${recipe.id}`} className="block">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/80 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:ring-brand/20">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={priority}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute right-3 top-3 z-10">
              <FavoriteButton recipeId={recipe.id} />
            </div>
          </div>

          <div className="p-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-sage-dark">
              {recipe.category}
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-stone-900 transition-colors group-hover:text-brand-dark">
              {recipe.name}
            </h3>
          </div>
        </div>
      </Link>
    </article>
  );
}
