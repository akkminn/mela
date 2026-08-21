import type { Recipe } from "@/services/mealDbService"
import {
  addFavourite,
  removeFavourite,
  getFavourites,
} from "@/services/firebaseService"

async function loadFavourites(): Promise<Recipe[]> {
  return getFavourites()
}

async function saveFavourite(recipe: Recipe): Promise<void> {
  return addFavourite(recipe)
}

async function deleteFavourite(idMeal: string): Promise<void> {
  return removeFavourite(idMeal)
}

export { loadFavourites, saveFavourite, deleteFavourite }
