import { useFavouritesViewModel } from "@/pages/Favourites/useFavouritesViewModel"
import { RecipeCard } from "@/components/RecipeCard/RecipeCard"

function FavouritesView() {
  const { favourites, loading, error, removeRecipe } = useFavouritesViewModel()

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 font-heading text-3xl font-medium text-foreground">Favourites</h1>

      {loading && <p className="text-muted-foreground">Loading favourites...</p>}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {!loading && !error && favourites.length === 0 && (
        <p className="text-muted-foreground">
          You haven't saved any favourites yet. Tap the heart on a recipe to add one.
        </p>
      )}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {favourites.map((recipe) => (
          <li key={recipe.idMeal}>
            <RecipeCard
              recipe={recipe}
              isFavourite
              onToggleFavourite={() => removeRecipe(recipe.idMeal)}
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

export { FavouritesView }
