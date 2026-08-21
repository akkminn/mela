import { useCallback, useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router"

import type { Recipe } from "@/types/recipe"
import { getRecipes, initialRecipes } from "@/pages/Home/HomeModel"
import { saveFavourite } from "@/pages/Favourites/FavouritesModel"
import { useAuth } from "@/context/AuthContext"

function toReadableError(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

function useHomeViewModel() {
  const [searchParams] = useSearchParams()
  const urlQuery = searchParams.get("q") ?? ""
  const navigate = useNavigate()
  const { user } = useAuth()

  const [query, setQuery] = useState(urlQuery)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [favouriteError, setFavouriteError] = useState<string | null>(null)
  const [favouritedIds, setFavouritedIds] = useState<Set<string>>(new Set())

  const runSearch = useCallback(async (searchQuery: string) => {
    setLoading(true)
    setError(null)
    try {
      const results = await getRecipes(searchQuery)
      setRecipes(results)
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while searching."))
    } finally {
      setLoading(false)
    }
  }, [])

  const loadInitialRecipes = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const results = await initialRecipes()
      setRecipes(results)
    } catch (err) {
      setError(toReadableError(err, "Something went wrong while loading recipes."))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (urlQuery) {
      setQuery(urlQuery)
      void runSearch(urlQuery)
    } else {
      setQuery("")
      void loadInitialRecipes()
    }
  }, [urlQuery, runSearch, loadInitialRecipes])

  const handleSearch = useCallback(() => {
    void runSearch(query)
  }, [query, runSearch])

  const handleAddFavourite = useCallback(async (recipe: Recipe) => {
    if (!user) {
      navigate("/auth")
      return
    }

    setFavouriteError(null)
    try {
      await saveFavourite(user.uid, recipe)
      setFavouritedIds((current) => new Set(current).add(recipe.idMeal))
    } catch (err) {
      setFavouriteError(
        toReadableError(err, "Something went wrong while saving this favourite.")
      )
    }
  }, [user, navigate])

  return {
    query,
    setQuery,
    recipes,
    loading,
    error,
    handleSearch,
    favouriteError,
    favouritedIds,
    handleAddFavourite,
  }
}

export { useHomeViewModel }
