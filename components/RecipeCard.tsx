"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock3, Heart } from "lucide-react";
import type { RecipeSummary } from "@/types/recipe";
import FavoriteButton from "./FavoriteButton";

interface RecipeCardProps {
  recipe: RecipeSummary;
  priority?: boolean;
}

export default function RecipeCard({
  recipe,
  priority = false,
}: RecipeCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-stone-900/10">
        {/* Image / Link */}
        <Link
          href={`/recipes/${recipe.id}`}
          className="block"
          aria-label={`View ${recipe.name} recipe`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Image gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60" />

            {/* Category */}
            <div className="absolute left-4 top-4">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/90 px-3 py-1.5 text-xs font-semibold text-stone-800 shadow-lg backdrop-blur-md">
                {recipe.category}
              </span>
            </div>

            {/* Favorite button */}
            <div
              className="absolute right-4 top-4"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
            >
              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
              >
                <FavoriteButton recipeId={recipe.id} />
              </motion.div>
            </div>

            {/* Bottom image info */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-1.5 text-sm font-medium">
                <Clock3 className="h-4 w-4" />
                <span>Easy to make</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Content */}
        <div className="p-5">
          <Link href={`/recipes/${recipe.id}`}>
            <h3 className="font-display text-xl font-bold leading-tight text-stone-900 transition-colors duration-300 group-hover:text-orange-600">
              {recipe.name}
            </h3>
          </Link>

          {/* Bottom row */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                <Clock3 className="h-4 w-4" />
              </span>

              <span>Quick recipe</span>
            </div>

            <Link
              href={`/recipes/${recipe.id}`}
              className="group/link flex items-center gap-1.5 text-sm font-semibold text-stone-800 transition-colors hover:text-orange-600"
            >
              View recipe

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-gradient-to-r from-orange-500 to-emerald-500"
        />
      </div>
    </motion.article>
  );
}
