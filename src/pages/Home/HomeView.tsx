import { useHomeViewModel } from "@/pages/Home/useHomeViewModel"

function HomeView() {
  const { recipes, loading, error } = useHomeViewModel()

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      {loading && <p className="text-muted-foreground">Loading recipes...</p>}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {recipes.map((recipe) => (
          <li key={recipe.idMeal} className="overflow-hidden rounded-lg border border-border">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="aspect-square w-full object-cover"
            />
            <div className="p-3">
              <h3 className="font-medium text-foreground">{recipe.strMeal}</h3>
              <p className="text-sm text-muted-foreground">
                {recipe.strCategory} · {recipe.strArea}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

export { HomeView }
