"use client";

import { useEffect, useState } from "react";
import { getFavoriteIds, isFavorite, toggleFavorite } from "@/lib/favorites";

interface FavoriteButtonProps {
  recipeId: string;
  className?: string;
}

export default function FavoriteButton({ recipeId, className = "" }: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setFavorited(isFavorite(recipeId));
    setMounted(true);

    function handleChange() {
      setFavorited(getFavoriteIds().includes(recipeId));
    }

    window.addEventListener("favorites-changed", handleChange);
    return () => window.removeEventListener("favorites-changed", handleChange);
  }, [recipeId]);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipeId);
    setFavorited((prev) => !prev);
  }

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Add to favorites"
        className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm ${className}`}
        disabled
      >
        <svg className="h-4 w-4 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={favorited}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-all hover:scale-110 hover:shadow-md ${className}`}
    >
      <svg
        className={`h-4 w-4 transition-colors ${favorited ? "fill-brand text-brand" : "text-stone-500 hover:text-brand"}`}
        fill={favorited ? "currentColor" : "none"}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  );
}
