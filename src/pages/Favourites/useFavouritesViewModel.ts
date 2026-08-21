import { useCallback, useEffect, useState } from "react"

import type { Recipe } from "@/types/recipe"
import { loadFavourites, deleteFavourite } from "@/pages/Favourites/FavouritesModel"
import { useAuth } from "@/context/AuthContext"

function toReadableError(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

function useFavouritesViewModel() {
  const { user } = useAuth()
  const userId = user?.uid ?? ""

  const [favourites, setFavourites] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadRecipes = useCallback(async () => {
    if (!userId) return

    setLoading(true)
    setError(null)
    try {
      const results = await loadFavourites(userId)
      setFavourites(results)
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while loading favourites."))
    } finally {
      setLoading(false)
    }
  }, [userId])

  const removeRecipe = useCallback(async (idMeal: string) => {
    if (!userId) return

    setError(null)
    try {
      await deleteFavourite(userId, idMeal)
      setFavourites((current) => current.filter((recipe) => recipe.idMeal !== idMeal))
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while removing this favourite."))
    }
  }, [userId])

  useEffect(() => {
    void loadRecipes()
  }, [loadRecipes])

  return { favourites, loading, error, loadRecipes, removeRecipe }
}

export { useFavouritesViewModel }
