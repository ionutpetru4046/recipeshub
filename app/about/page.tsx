import Link from "next/link";

export const metadata = {
  title: "About | RecipeHub",
  description: "Learn about RecipeHub — your destination for discovering great recipes",
};

const features = [
  {
    icon: "🔍",
    title: "Smart Search",
    description:
      "Find recipes instantly by name, ingredient, or category. Our search connects you to thousands of dishes.",
  },
  {
    icon: "❤️",
    title: "Save Favorites",
    description:
      "Heart the recipes you love and access them anytime from your personal favorites collection.",
  },
  {
    icon: "🌍",
    title: "Global Cuisines",
    description:
      "Explore dishes from every corner of the world — from Italian pasta to Thai curries and beyond.",
  },
  {
    icon: "📱",
    title: "Works Everywhere",
    description:
      "A responsive design that looks great on your phone, tablet, or desktop — cook with any device.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          About RecipeHub
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-600">
          RecipeHub was built for home cooks who love discovering new flavors.
          We make it easy to browse, search, and save recipes so you can spend
          less time deciding and more time cooking.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-2">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-stone-200 bg-white p-8 transition-shadow hover:shadow-md"
          >
            <span className="text-3xl">{feature.icon}</span>
            <h3 className="mt-4 font-display text-xl font-semibold text-stone-900">
              {feature.title}
            </h3>
            <p className="mt-2 leading-relaxed text-stone-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 overflow-hidden rounded-3xl bg-stone-900 px-8 py-12 text-center text-white sm:px-16">
        <h2 className="font-display text-2xl font-bold">Ready to cook?</h2>
        <p className="mx-auto mt-3 max-w-md text-stone-400">
          Jump into our recipe collection and find something delicious for
          tonight&apos;s dinner.
        </p>
        <Link
          href="/recipes"
          className="mt-6 inline-flex rounded-xl bg-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
