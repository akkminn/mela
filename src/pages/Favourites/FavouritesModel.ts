import type { Recipe } from "@/types/recipe"
import {
  addFavourite,
  removeFavourite,
  getFavourites,
} from "@/services/firebaseService"

async function loadFavourites(userId: string): Promise<Recipe[]> {
  return getFavourites(userId)
}

async function saveFavourite(userId: string, recipe: Recipe): Promise<void> {
  return addFavourite(userId, recipe)
}

async function deleteFavourite(userId: string, idMeal: string): Promise<void> {
  return removeFavourite(userId, idMeal)
}

export { loadFavourites, saveFavourite, deleteFavourite }
