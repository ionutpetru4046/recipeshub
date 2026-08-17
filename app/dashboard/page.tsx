import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ChefHat,
  Heart,
  ListChecks,
  LogOut,
  Plus,
  ShoppingBasket,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const fullName =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "Chef";

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-white">
              <ChefHat className="h-6 w-6" />
            </div>

            <div>
              <p className="font-display text-lg font-bold text-stone-900">
                RecipeHub
              </p>

              <p className="text-xs text-stone-500">
                Your kitchen dashboard
              </p>
            </div>
          </Link>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-10">
          <p className="text-sm font-medium text-orange-600">
            Your dashboard
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-stone-900">
            Welcome back, {fullName}
          </h1>

          <p className="mt-3 max-w-2xl text-stone-500">
            Keep your favorite recipes organized and plan your next delicious
            meal.
          </p>
        </div>

        {/* Quick actions */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            href="/favorites"
            icon={<Heart className="h-5 w-5" />}
            title="Favorites"
            description="Your saved recipes"
          />

          <DashboardCard
            href="/meal-planner"
            icon={<CalendarDays className="h-5 w-5" />}
            title="Meal Planner"
            description="Plan your week"
          />

          <DashboardCard
            href="/shopping-list"
            icon={<ShoppingBasket className="h-5 w-5" />}
            title="Shopping List"
            description="Organize ingredients"
          />

          <DashboardCard
            href="/recipes"
            icon={<BookOpen className="h-5 w-5" />}
            title="Browse Recipes"
            description="Discover something new"
          />
        </div>

        {/* Main dashboard */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Recent recipes */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-stone-900">
                  Recent Recipes
                </h2>

                <p className="mt-1 text-sm text-stone-500">
                  Your latest recipe activity.
                </p>
              </div>

              <Link
                href="/recipes"
                className="text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                Browse all
              </Link>
            </div>

            <div className="mt-8 flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-stone-200 bg-stone-50/70 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                <BookOpen className="h-5 w-5" />
              </div>

              <p className="mt-4 font-semibold text-stone-900">
                Your recipe activity will appear here
              </p>

              <p className="mt-1 text-sm text-stone-500">
                Start exploring recipes to build your collection.
              </p>

              <Link
                href="/recipes"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
              >
                <Plus className="h-4 w-4" />
                Explore recipes
              </Link>
            </div>
          </section>

          {/* Weekly plan */}
          <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CalendarDays className="h-5 w-5" />
            </div>

            <h2 className="mt-5 font-display text-xl font-bold text-stone-900">
              Weekly Plan
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-stone-500">
              Plan your meals for the week and make grocery shopping easier.
            </p>

            <Link
              href="/meal-planner"
              className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm font-semibold text-stone-800 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
            >
              <CalendarDays className="h-4 w-4" />
              Start planning
            </Link>
          </section>
        </div>

        {/* Shopping list */}
        <section className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ListChecks className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-stone-900">
                  Shopping List
                </h2>

                <p className="mt-1 text-sm text-stone-500">
                  Your grocery list will appear here.
                </p>
              </div>
            </div>

            <Link
              href="/shopping-list"
              className="inline-flex items-center justify-center rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-500"
            >
              Open shopping list
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function DashboardCard({
  href,
  icon,
  title,
  description,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>

      <h3 className="mt-4 font-display font-bold text-stone-900">
        {title}
      </h3>

      <p className="mt-1 text-sm text-stone-500">{description}</p>
    </Link>
  );
}
