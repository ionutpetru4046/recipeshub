import type { Category, Recipe, RecipeSummary } from "@/types/recipe";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealDB<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return null;
    }

    return res.json() as Promise<T>;
  } catch {
    return null;
  }
}

interface MealDBIngredient {
  [key: `strIngredient${number}`]: string | null;
  [key: `strMeasure${number}`]: string | null;
}

interface MealDBMeal extends MealDBIngredient {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strMealThumb: string;
  strInstructions: string;
  strTags: string | null;
  strYoutube: string | null;
}

function parseIngredients(meal: MealDBMeal): Recipe["ingredients"] {
  const ingredients: Recipe["ingredients"] = [];

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (name) {
      ingredients.push({ name, measure: measure ?? "" });
    }
  }

  return ingredients;
}

function toRecipe(meal: MealDBMeal): Recipe {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory,
    area: meal.strArea,
    image: meal.strMealThumb,
    instructions: meal.strInstructions,
    ingredients: parseIngredients(meal),
    tags: meal.strTags?.split(",").map((t) => t.trim()) ?? [],
    youtube: meal.strYoutube ?? undefined,
  };
}

function toSummary(meal: Pick<MealDBMeal, "idMeal" | "strMeal" | "strMealThumb" | "strCategory">): RecipeSummary {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
  };
}

export async function getCategories(): Promise<Category[]> {
  const data = await fetchMealDB<{ categories: Array<{ strCategory: string; strCategoryThumb: string; strCategoryDescription: string }> | null }>(
    "/categories.php"
  );

  return (data?.categories ?? []).map((c) => ({
    name: c.strCategory,
    image: c.strCategoryThumb,
    description: c.strCategoryDescription,
  }));
}

export async function getRecipesByCategory(category: string): Promise<RecipeSummary[]> {
  const data = await fetchMealDB<{ meals: MealDBMeal[] | null }>(
    `/filter.php?c=${encodeURIComponent(category)}`
  );

  return (data?.meals ?? []).map(toSummary);
}

export async function searchRecipes(query: string): Promise<RecipeSummary[]> {
  if (!query.trim()) return [];

  const data = await fetchMealDB<{ meals: MealDBMeal[] | null }>(
    `/search.php?s=${encodeURIComponent(query)}`
  );

  return (data?.meals ?? []).map(toSummary);
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const data = await fetchMealDB<{ meals: MealDBMeal[] | null }>(
    `/lookup.php?i=${encodeURIComponent(id)}`
  );

  const meal = data?.meals?.[0];
  return meal ? toRecipe(meal) : null;
}

export async function getRecipesByIds(ids: string[]): Promise<RecipeSummary[]> {
  const recipes = await Promise.all(ids.map((id) => getRecipeById(id)));
  return recipes
    .filter((r): r is Recipe => r !== null)
    .map(({ id, name, image, category }) => ({ id, name, image, category }));
}

export async function getFeaturedRecipes(count = 8): Promise<RecipeSummary[]> {
  const results = await Promise.all(
    Array.from({ length: count }, () =>
      fetchMealDB<{ meals: MealDBMeal[] | null }>("/random.php")
    )
  );

  const seen = new Set<string>();
  const recipes: RecipeSummary[] = [];

  for (const data of results) {
    const meal = data?.meals?.[0];
    if (meal && !seen.has(meal.idMeal)) {
      seen.add(meal.idMeal);
      recipes.push(toSummary(meal));
    }
  }

  return recipes;
}

export async function getAllRecipeIds(): Promise<string[]> {
  const categories = await getCategories();
  const idSets = await Promise.all(
    categories.map((c) => getRecipesByCategory(c.name))
  );

  return [...new Set(idSets.flat().map((r) => r.id))];
}
