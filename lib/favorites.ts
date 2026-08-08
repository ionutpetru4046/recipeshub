const STORAGE_KEY = "recipehub-favorites";

export function getFavoriteIds(): string[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(id: string): string[] {
  const favorites = getFavoriteIds();
  const next = favorites.includes(id)
    ? favorites.filter((f) => f !== id)
    : [...favorites, id];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("favorites-changed", { detail: next }));

  return next;
}

export function isFavorite(id: string): boolean {
  return getFavoriteIds().includes(id);
}
