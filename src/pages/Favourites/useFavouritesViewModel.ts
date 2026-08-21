import { useCallback, useEffect, useState } from "react"

import type { Recipe } from "@/services/mealDbService"
import { loadFavourites, deleteFavourite } from "@/pages/Favourites/FavouritesModel"

function toReadableError(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

function useFavouritesViewModel() {
  const [favourites, setFavourites] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadRecipes = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const results = await loadFavourites()
      setFavourites(results)
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while loading favourites."))
    } finally {
      setLoading(false)
    }
  }, [])

  const removeRecipe = useCallback(async (idMeal: string) => {
    setError(null)
    try {
      await deleteFavourite(idMeal)
      setFavourites((current) => current.filter((recipe) => recipe.idMeal !== idMeal))
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while removing this favourite."))
    }
  }, [])

  useEffect(() => {
    void loadRecipes()
  }, [loadRecipes])

  return { favourites, loading, error, loadRecipes, removeRecipe }
}

export { useFavouritesViewModel }
