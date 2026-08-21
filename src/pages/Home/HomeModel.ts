import { searchRecipes, searchByFirstLetter, getRecipeById } from "@/services/mealDbService"
import type { Recipe } from "@/types/recipe"

const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("")
const RANDOM_LETTER_COUNT = 10
const INITIAL_RECIPE_COUNT = 20

function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

async function getRecipes(query: string): Promise<Recipe[]> {
  const trimmed = query.trim()

  if (trimmed.length < 2) {
    throw new Error("Enter at least 2 characters to search.")
  }

  return searchRecipes(trimmed)
}

async function initialRecipes(): Promise<Recipe[]> {
  const letters = shuffle(ALPHABET).slice(0, RANDOM_LETTER_COUNT)

  const results = await Promise.all(
    letters.map((letter) => searchByFirstLetter(letter))
  )

  const merged = results.flat()
  const uniqueByIdMeal = Array.from(
    new Map(merged.map((recipe) => [recipe.idMeal, recipe])).values()
  )

  return shuffle(uniqueByIdMeal).slice(0, INITIAL_RECIPE_COUNT)
}

async function getRecipeDetail(id: string): Promise<Recipe | null> {
  const trimmed = id.trim()

  if (!trimmed) {
    throw new Error("A recipe id is required.")
  }

  return getRecipeById(trimmed)
}

export { getRecipes, initialRecipes, getRecipeDetail }
