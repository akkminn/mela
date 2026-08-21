import { useCallback, useEffect, useState } from "react"
import { useSearchParams } from "react-router"

import type { Recipe } from "@/services/mealDbService"
import { getRecipes, initialRecipes } from "@/pages/Home/HomeModel"

function toReadableError(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback
}

function useHomeViewModel() {
  const [searchParams] = useSearchParams()
  const urlQuery = searchParams.get("q") ?? ""

  const [query, setQuery] = useState(urlQuery)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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

  return { query, setQuery, recipes, loading, error, handleSearch }
}

export { useHomeViewModel }
