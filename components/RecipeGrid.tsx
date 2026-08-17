"use client";

import { motion, type Variants } from "framer-motion";
import type { RecipeSummary } from "@/types/recipe";
import RecipeCard from "./RecipeCard";

interface RecipeGridProps {
  recipes: RecipeSummary[];
  priorityFirst?: boolean;
}

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function RecipeGrid({
  recipes,
  priorityFirst = false,
}: RecipeGridProps) {
  if (!recipes.length) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-stone-50/50 px-6 text-center">
        <div>
          <p className="font-display text-xl font-semibold text-stone-900">
            No recipes found
          </p>

          <p className="mt-2 text-sm text-stone-500">
            Try searching for something different.
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.05,
      }}
      className="
        grid
        grid-cols-1
        gap-6
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
    >
      {recipes.map((recipe, index) => (
        <motion.div key={recipe.id} variants={cardVariants}>
          <RecipeCard
            recipe={recipe}
            priority={priorityFirst && index < 4}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
