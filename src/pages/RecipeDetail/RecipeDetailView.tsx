import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

import type { Recipe } from "@/types/recipe"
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
            className="mt-4 w-full rounded-xl border-t-4 border-t-primary object-cover shadow-sm"
          />

          <h1 className="mt-4 font-heading text-3xl font-medium text-foreground">
            {recipe.strMeal}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center rounded-full bg-secondary/15 px-2 py-0.5 font-medium tracking-wide text-secondary uppercase">
              {recipe.strCategory}
            </span>
            <span className="text-muted-foreground">{recipe.strArea}</span>
          </p>

          <h2 className="mt-8 font-heading text-xl font-medium text-foreground">
            Ingredients
          </h2>
          <ul className="mt-3 space-y-1.5 border-t border-dashed border-border pt-3">
            {getIngredients(recipe).map(({ ingredient, measure }) => (
              <li key={ingredient} className="flex gap-2">
                <span aria-hidden="true" className="text-primary">
                  •
                </span>
                <span>
                  {measure ? `${measure} ` : ""}
                  {ingredient}
                </span>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-heading text-xl font-medium text-foreground">
            Instructions
          </h2>
          <p className="mt-3 whitespace-pre-line border-t border-dashed border-border pt-3 leading-relaxed">
            {recipe.strInstructions}
          </p>

          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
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
