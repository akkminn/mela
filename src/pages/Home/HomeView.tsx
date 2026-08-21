import { useHomeViewModel } from "@/pages/Home/useHomeViewModel"
import { RecipeCard } from "@/components/RecipeCard/RecipeCard"

function HomeView() {
  const {
    recipes,
    loading,
    error,
    favouriteError,
    favouritedIds,
    handleAddFavourite,
  } = useHomeViewModel()

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      {loading && <p className="text-muted-foreground">Loading recipes...</p>}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      {favouriteError && (
        <p role="alert" className="text-destructive">
          {favouriteError}
        </p>
      )}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {recipes.map((recipe) => (
          <li key={recipe.idMeal}>
            <RecipeCard
              recipe={recipe}
              isFavourite={favouritedIds.has(recipe.idMeal)}
              onToggleFavourite={() => handleAddFavourite(recipe)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

export { HomeView }
