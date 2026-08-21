import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

import type { Recipe } from "@/services/mealDbService"
import { getRecipeDetail } from "@/pages/Home/HomeModel"

interface Ingredient {
  ingredient: string
  measure: string
}

function getIngredients(recipe: Recipe): Ingredient[] {
  const ingredients: Ingredient[] = []

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`]
    const measure = recipe[`strMeasure${i}`]

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure?.trim() ?? "",
      })
    }
  }

  return ingredients
}

function RecipeDetailView() {
  const { id } = useParams<{ id: string }>()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    let cancelled = false

    async function loadRecipe() {
      setLoading(true)
      setError(null)
      try {
        const result = await getRecipeDetail(id as string)
        if (!cancelled) setRecipe(result)
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading this recipe."
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadRecipe()

    return () => {
      cancelled = true
    }
  }, [id])

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back
      </Link>

      {loading && <p className="mt-4 text-muted-foreground">Loading recipe...</p>}
      {error && (
        <p role="alert" className="mt-4 text-destructive">
          {error}
        </p>
      )}
      {!loading && !error && !recipe && (
        <p className="mt-4 text-muted-foreground">Recipe not found.</p>
      )}

      {recipe && (
        <article>
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="mt-4 w-full rounded-lg object-cover"
          />

          <h1 className="mt-4 text-2xl font-bold text-foreground">{recipe.strMeal}</h1>
          <p className="text-muted-foreground">
            {recipe.strCategory} · {recipe.strArea}
          </p>

          <h2 className="mt-6 text-lg font-semibold text-foreground">Ingredients</h2>
          <ul className="mt-2 space-y-1">
            {getIngredients(recipe).map(({ ingredient, measure }) => (
              <li key={ingredient}>
                {measure ? `${measure} ` : ""}
                {ingredient}
              </li>
            ))}
          </ul>

          <h2 className="mt-6 text-lg font-semibold text-foreground">Instructions</h2>
          <p className="mt-2 whitespace-pre-line">{recipe.strInstructions}</p>

          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-primary underline underline-offset-4"
            >
              Watch on YouTube
            </a>
          )}
        </article>
      )}
    </main>
  )
}

export { RecipeDetailView }
