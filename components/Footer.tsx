import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-lg">
                🍳
              </span>
              <span className="font-display text-xl font-semibold text-white">
                RecipeHub
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              Your go-to destination for discovering, saving, and cooking delicious
              recipes from cuisines around the world.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/recipes" className="transition-colors hover:text-brand">
                  All Recipes
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="transition-colors hover:text-brand">
                  My Favorites
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-brand">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {["Beef", "Chicken", "Dessert", "Seafood"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/recipes?category=${encodeURIComponent(cat)}`}
                    className="transition-colors hover:text-brand"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 sm:flex-row">
          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} RecipeHub. Recipe data from{" "}
            <a
              href="https://www.themealdb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-stone-300"
            >
              TheMealDB
            </a>
            .
          </p>
          <p className="text-sm text-stone-500">Made with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
}
