"use client";
import Link from "next/link";
import { Suspense } from "react";
import { motion } from "framer-motion";
import SearchBar from "./SearchBar";
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(232,93,4,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(82,121,111,0.15) 0%, transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={itemVariants}>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-brand-dark shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
              Discover thousands of delicious recipes
            </p>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl font-bold tracking-tight text-stone-900 sm:text-6xl lg:text-7xl"
          >
            Cook something{" "}
            <span className="bg-gradient-to-r from-brand via-orange-500 to-brand-dark bg-clip-text text-transparent">
              amazing
            </span>{" "}
            tonight
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl"
          >
            Browse curated recipes from around the world. Save your favorites,
            plan meals, and discover your next culinary obsession in seconds.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-12">
            <Suspense
              fallback={
                <div className="mx-auto h-14 max-w-xl animate-pulse rounded-2xl bg-white/60 shadow-lg" />
              }
            >
              <SearchBar
                size="lg"
                placeholder="Search pasta, chicken, dessert..."
              />
            </Suspense>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-stone-500"
          >
            <span>Popular:</span>

            {["Pasta", "Chicken", "Dessert", "Seafood"].map((term, index) => (
              <motion.div
                key={term}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.7 + index * 0.08,
                }}
              >
                <Link
                  href={`/recipes?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-stone-200 bg-white px-4 py-2 font-medium text-stone-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-brand/5 hover:text-brand-dark hover:shadow-lg"
                >
                  {term}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
