// This file will contain all communication with TheMealDB API.

export interface Recipe {
  idMeal: string
  strMeal: string
  strCategory: string
  strArea: string
  strInstructions: string
  strMealThumb: string
  strTags: string | null
  strYoutube: string | null
  strSource: string | null
  [key: `strIngredient${number}`]: string | null | undefined
  [key: `strMeasure${number}`]: string | null | undefined
}

export interface MealDbSearchResponse {
  meals: Recipe[] | null
}

const SEARCH_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s="
const SEARCH_BY_LETTER_URL = "https://www.themealdb.com/api/json/v1/1/search.php?f="

async function searchRecipes(query: string): Promise<Recipe[]> {
  const url = `${SEARCH_URL}${encodeURIComponent(query)}`
  console.log("[mealDbService] searchRecipes:", url)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(
      `Failed to search recipes for "${query}": ${response.status} ${response.statusText}`
    )
  }

  const data: MealDbSearchResponse = await response.json()
  console.log("[mealDbService] searchRecipes result:", data.meals?.length ?? 0, "meals")

  return data.meals ?? []
}

async function searchByFirstLetter(letter: string): Promise<Recipe[]> {
  const url = `${SEARCH_BY_LETTER_URL}${encodeURIComponent(letter)}`
  console.log("[mealDbService] searchByFirstLetter:", url)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(
      `Failed to search recipes starting with "${letter}": ${response.status} ${response.statusText}`
    )
  }

  const data: MealDbSearchResponse = await response.json()
  console.log(
    "[mealDbService] searchByFirstLetter result:",
    data.meals?.length ?? 0,
    "meals"
  )

  return data.meals ?? []
}

export { searchRecipes, searchByFirstLetter }
