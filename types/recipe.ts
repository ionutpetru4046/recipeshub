export interface Ingredient {
  name: string;
  measure: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  area: string;
  image: string;
  instructions: string;
  ingredients: Ingredient[];
  tags: string[];
  youtube?: string;
}

export interface RecipeSummary {
  id: string;
  name: string;
  image: string;
  category: string;
}

export interface Category {
  name: string;
  image: string;
  description: string;
}
